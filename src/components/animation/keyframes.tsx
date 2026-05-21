import { keyframes } from "@mui/material/styles";

// Animation Keyframes
const fadeInUp = keyframes`
	from {
		opacity: 0;
		transform: translateY(20px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
`;

const backgroundFloat = keyframes`
	0%, 100% { transform: translate(0, 0); }
	50% { transform: translate(-20px, 20px); }
`;

const imageFloat = keyframes`
	0%, 100% { transform: translate(0, 0); }
	50% { transform: translate(-10px, 10px); }
`;

const pulse = keyframes`
	0%, 100% {  transform: scale(1); }
	50% { transform: scale(1.05); }
`;

export { fadeInUp, backgroundFloat, imageFloat, pulse };
