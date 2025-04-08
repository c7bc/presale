import React from "react";
import styles from "./SharkBackground.module.scss";

interface SharkBackgroundProps {
  className?: string;
}

export default function SharkBackground({ className = "" }: SharkBackgroundProps) {
  // Aumentando o número de bolhas para criar um efeito mais bonito
  const numberOfBubbles = 30;

  return (
    <div className={`${styles.container} ${className}`}>
      {/* Apenas as bolhas, com tubarões comentados temporariamente */}
      <div className={styles.bubbleContainer}>
        {Array.from({ length: numberOfBubbles }).map((_, i) => (
          <div key={`bubble-${i + 1}`} className={`${styles[`bubbleX${(i % 15) + 1}`]} ${styles[`bubbleY${(i % 15) + 1}`]}`}></div>
        ))}
      </div>
      
      {/* Tubarões temporariamente removidos
      <div className={styles.sharkContainerRightToLeft}>
        {sharkConfigurations.rightToLeft.map((shark, index) => (
          <div 
            key={`shark-right-to-left-${index}`}
            className={styles.sharkPos} 
            style={{ top: shark.top, left: shark.left }}
          >
            <div className={`${styles.sharkRotate} ${styles[shark.size]} ${styles.flipped}`}>
              <Image 
                src={`/img/${shark.image}`} 
                alt="Shark" 
                width={245} 
                height={110} 
                className={styles.sharkImage} 
              />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.sharkContainerLeftToRight}>
        {sharkConfigurations.leftToRight.map((shark, index) => (
          <div 
            key={`shark-left-to-right-${index}`}
            className={styles.sharkPos} 
            style={{ top: shark.top, left: shark.left }}
          >
            <div className={`${styles.sharkRotate} ${styles[shark.size]}`}>
              <Image 
                src={`/img/${shark.image}`} 
                alt="Shark" 
                width={245} 
                height={110} 
                className={styles.sharkImage} 
              />
            </div>
          </div>
        ))}
      </div>
      */}
    </div>
  );
}