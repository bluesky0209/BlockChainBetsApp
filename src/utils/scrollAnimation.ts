import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { keyframes } from '@mui/material/styles';

export const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const fadeInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

export const fadeInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

export const useScrollAnimation = (options = {}) => {
    const defaultOptions = {
        threshold: 0.1,
        triggerOnce: true,
        delay: 0,
        animation: 'fadeInUp'
    };

    const config = { ...defaultOptions, ...options };
    const { ref, inView } = useInView(config);

    return { ref, inView, animation: config.animation };
};

export const getAnimationStyles = (isVisible: boolean, animation = 'fadeInUp', delay = 0) => ({
    opacity: 0,
    transform: 'translateY(20px)',
    transition: `all 0.6s ease-out ${delay}s`,
    ...(isVisible && {
        opacity: 1,
        transform: 'translateY(0)',
    })
}); 