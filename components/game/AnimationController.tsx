// components/game/AnimationController.tsx
import React, { useEffect, useCallback, useState } from 'react';
import { useSpring, animated, config } from '@react-spring/three';
import { useGameStore } from '../../stores/gameStore';
import { GamePhase } from '../../types/game.types';
import { Revolver } from './Revolver';
import { Table } from './Table';

interface Props {
  revolverRef: React.MutableRefObject<any>;
}

export const AnimationController: React.FC<Props> = ({ revolverRef }) => {
  const { phase, setPhase, lastOutcome, currentTurn, role } = useGameStore();
  const [isDead, setIsDead] = useState(false);

  // Gun Spring
  const [gunSpring, gunApi] = useSpring(() => ({
    position: [0, -0.4, 0.2],
    rotation: [0, -Math.PI / 2, 0],
    cylinderRotation: 0,
    config: config.gentle,
  }));

  // Opponent Spring
  const [opponentSpring, opponentApi] = useSpring(() => ({
    position: [0, -0.3, -1.8],
    rotation: [0, 0, 0],
  }));

  const animateLoadBullet = useCallback(async () => {
    setIsDead(false);
    await gunApi.start({ position: [0, -0.2, 0.4], rotation: [0, -Math.PI / 2.5, 0] });
    await new Promise(r => setTimeout(r, 500));
    await gunApi.start({ position: [0, -0.4, 0.2], rotation: [0, -Math.PI / 2, 0] });
    setPhase(GamePhase.SPINNING);
  }, [gunApi, setPhase]);

  const animateSpin = useCallback(async () => {
    const extraSpins = 3 + Math.random() * 2;
    const currentRotation = (gunSpring.cylinderRotation as any).animation.to ?? 0;
    await gunApi.start({ 
      cylinderRotation: currentRotation + Math.PI * 2 * extraSpins,
      config: { duration: 1500, easing: (t) => t * (2 - t) }
    });
    setPhase(currentTurn === role ? GamePhase.PLAYER_TURN : GamePhase.OPPONENT_TURN);
  }, [gunApi, currentTurn, role, setPhase, gunSpring.cylinderRotation]);

  const animateShoot = useCallback(async () => {
    const isLocal = currentTurn === role;
    
    if (isLocal) {
      // Player raises gun to THEIR OWN head (Temple position)
      // Camera is at [0, 0.7, 1.4]. Gun moved to far right and tilted back/left
      await gunApi.start({ 
        position: [0.55, 0.5, 1.1], 
        rotation: [-0.4, -Math.PI / 1.8, 0.3],
        config: config.stiff 
      });
    } else {
      // Gun moves to OPPONENT'S head across the table
      // Opponent head is at [0, 0.8, -1.8]
      await gunApi.start({ 
        position: [0.4, 0.9, -1.8], 
        rotation: [0, Math.PI / 2, 0],
        config: config.stiff 
      });
    }
    
    await new Promise(r => setTimeout(r, 1000));

    if (lastOutcome === 'bullet') {
      setIsDead(true);
      
      if (!isLocal) {
        // Opponent collapses
        await opponentApi.start({
          position: [0, -0.8, -2.2],
          rotation: [-1.2, 0, 0.2],
          config: { mass: 2, tension: 150, friction: 20 }
        });
      }
      
      // Kickback
      await gunApi.start({ 
        position: isLocal ? [0.7, 0.6, 0.7] : [0.3, 1.0, -1.4], 
        rotation: isLocal ? [-0.8, -Math.PI / 2 - 0.5, 0.6] : [0.5, Math.PI / 2 + 0.5, -0.3],
        config: { mass: 1, tension: 500, friction: 10 }
      });

      await new Promise(r => setTimeout(r, 3000));
      setPhase(GamePhase.GAME_OVER);
    } else {
      // Click
      await gunApi.start({ 
        position: isLocal ? [0.62, 0.42, 0.62] : [0.22, 0.82, -1.48], 
        config: { mass: 1, tension: 1000, friction: 10 }
      });
      await new Promise(r => setTimeout(r, 800));
      // Lower gun
      await gunApi.start({ 
        position: [0, -0.4, 0.2], 
        rotation: [0, -Math.PI / 2, 0],
        config: config.gentle 
      });
      setPhase(currentTurn === role ? GamePhase.PLAYER_TURN : GamePhase.OPPONENT_TURN);
    }
  }, [gunApi, opponentApi, lastOutcome, setPhase, currentTurn, role]);

  useEffect(() => {
    switch (phase) {
      case GamePhase.LOADING_BULLET:
        animateLoadBullet();
        break;
      case GamePhase.SPINNING:
        animateSpin();
        break;
      case GamePhase.RESOLVING:
        animateShoot();
        break;
    }
  }, [phase, animateLoadBullet, animateSpin, animateShoot]);

  return (
    <>
      <Table opponentSpring={opponentSpring} />
      
      {isDead && (
        <mesh position={[0, 0, 1]}>
          <planeGeometry args={[10, 10]} />
          <meshBasicMaterial color="black" transparent opacity={1} depthTest={false} />
        </mesh>
      )}

      <animated.group 
        position={gunSpring.position as any} 
        rotation={gunSpring.rotation as any}
      >
        <Revolver ref={revolverRef} cylinderRotation={gunSpring.cylinderRotation} />
      </animated.group>
    </>
  );
};
