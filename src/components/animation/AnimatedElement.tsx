import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";
import { useScrollAnimation } from "../../utils/scrollAnimation";

interface AnimatedElementProps {
	children: React.ReactNode;
	animation?: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight';
	delay?: number;
	threshold?: number;
	className?: string;
}

const AnimatedElement = ({
	children,
	animation = 'fadeInUp',
	delay = 0,
	threshold = 0.1,
	className = ""
}: AnimatedElementProps) => {
	const { ref, inView } = useScrollAnimation({
		threshold,
		animation
	});

	return (
		<AnimatedWrapper ref={ref} $isVisible={inView} $delay={delay} className={className}>
			{children}
		</AnimatedWrapper>
	);
};

const AnimatedWrapper = styled(Box)<{
	$isVisible: boolean;
	$delay: number;
}>(({ theme, $isVisible, $delay }) => ({
	opacity: 0,
	transform: 'translateY(20px)',
	transition: `all 0.6s ease-out ${$delay}s`,
	...$isVisible && {
		opacity: 1,
		transform: 'translateY(0)',
	}
}));

export { AnimatedElement }; 