"use client";

import React, { useEffect, useState } from 'react';
import styles from './PageTransition.module.css';

interface PageTransitionProps {
  children: React.ReactNode;
  type?: 'fade' | 'slide';  // Tipo de animação (fade é o padrão)
}

export default function PageTransition({ 
  children, 
  type = 'fade' 
}: PageTransitionProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Ativar animação após o componente ser montado
    setMounted(true);
  }, []);

  // Se for slide, use as classes de slide, caso contrário use o container de transição padrão
  const transitionClass = type === 'slide' 
    ? styles.slideEnterActive
    : styles.transitionContainer;

  return (
    <div className={mounted ? transitionClass : 'opacity-0'}>
      {children}
    </div>
  );
}