import CountUp from 'react-countup';
import { styled } from "@mui/material/styles";
import { Box, Container, Typography } from "@mui/material";

import { sportsWinPrizesImg } from "../../assets/image";
import { pulse } from "../../components/animation/keyframes";
import { HeaderTitle } from "../../components/typography/typography";
import { useScrollAnimation } from '../../utils/scrollAnimation';

const stats = [
	{ value: 100, mark: "", suffix: "K+", label: "Active Users" },
	{ value: 10, mark: "$", suffix: "M+", label: "Total Volume" },
	{ value: 50, mark: "$", suffix: "M+", label: "Winning Prize" },
	{ value: 1800, mark: "", suffix: "+", label: "Winner Count" },
]

const SportsWinPrizes = () => {
	const { ref: titleRef, inView: titleInView } = useScrollAnimation();
	const { ref: contentRef, inView: contentInView } = useScrollAnimation();
	const { ref: statsRef, inView: statsInView } = useScrollAnimation();

	return (
		<SportsWinPrizesWrapper>
			<Container maxWidth="xl">
				<SportsWinPrizesContainer>
					<AnimatedHeader ref={titleRef} $isVisible={titleInView}>
						<HeaderTitle variant="h1" className="gradient-text">
							WIN BIG, PLAYING WHAT YOU ENJOY!
						</HeaderTitle>
						<Typography variant="h4" className="subtitle">
							WIDE RANGE OF SPORTS WITH GREAT ODDS 🔥
						</Typography>
					</AnimatedHeader>

					<ContentWrapper>
						<AnimatedContent ref={contentRef} $isVisible={contentInView}>
							<Box className="gradient-circle-1" />
							<Box className="gradient-circle-2" />
							<Box className="gradient-circle-3" />

							<ImageSection>
								<ImageWrapper>
									<img src={sportsWinPrizesImg} alt="Sports Preview" />
								</ImageWrapper>
							</ImageSection>

							<TextSection>
								<HeaderTitle variant="h2">
									Play your passion, Win Big Prizes.
								</HeaderTitle>

								<Typography variant="body1">
									We empower players by offering them great odds and statistics on a wide range of sports and events, providing amazing opportunities to win big.
								</Typography>
							</TextSection>
						</AnimatedContent>

						<AnimatedStats ref={statsRef} $isVisible={statsInView}>
							{stats.map((stat, index) => (
								<StatItem key={index}>
									<Typography variant="h3" className="value">
										{stat.mark}
										{statsInView && (
											<CountUp
												start={0}
												end={stat.value}
												duration={2.5}
												separator=","
												decimals={0}
												decimal="."
												suffix={stat.suffix}
											/>
										)}
									</Typography>
									<Typography variant="body2" className="label">
										{stat.label}
									</Typography>
								</StatItem>
							))}
						</AnimatedStats>
					</ContentWrapper>
				</SportsWinPrizesContainer>
			</Container>
		</SportsWinPrizesWrapper>
	)
}

const SportsWinPrizesWrapper = styled(Box)(({ theme }) => ({
	width: '100%',
	paddingTop: '80px',
	overflow: 'hidden',
	backgroundColor: theme.palette.common.mainBg,

	[theme.breakpoints.down('md')]: {
		paddingTop: '60px',
	}
}));

const SportsWinPrizesContainer = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'center',
	gap: theme.spacing(5),
	minHeight: 'calc(100vh - 80px)',
	padding: `${theme.spacing(6)} 0 0 0`,

	'.gradient-text': {
		background: `linear-gradient(135deg, 
			${theme.palette.common.thirdGradient}, 
			${theme.palette.common.secondGradient}
		)`,
		WebkitBackgroundClip: 'text',
		WebkitTextFillColor: 'transparent',
		textAlign: 'center',
	},

	'.subtitle': {
		color: theme.palette.common.secondTypography,
		textAlign: 'center',
		maxWidth: '750px',
		marginBottom: theme.spacing(4),
	},

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(3),
		minHeight: 'unset',
		padding: `${theme.spacing(4)} 0 0 0`,

		'.subtitle': {
			marginBottom: theme.spacing(2),
		}
	}
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
	width: '100%',
	maxWidth: '1200px',
	margin: '0 auto',
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(5),

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(3),
	}
}));

const ContentContainer = styled(Box)(({ theme }) => ({
	position: 'relative',
	display: 'flex',
	gap: theme.spacing(8),
	padding: theme.spacing(6),
	borderRadius: '24px',
	backgroundColor: theme.palette.common.boxBg,
	border: `1px solid ${theme.palette.common.boxBorder}`,
	overflow: 'hidden',
	isolation: 'isolate',

	'.gradient-circle-1, .gradient-circle-2, .gradient-circle-3': {
		position: 'absolute',
		borderRadius: '50%',
		zIndex: -1,
	},

	'.gradient-circle-1': {
		width: '400px',
		height: '400px',
		top: '-200px',
		left: '-200px',
		background: `radial-gradient(circle, 
			${theme.palette.common.firstGradient}20 0%, 
			transparent 70%
		)`,
	},

	'.gradient-circle-2': {
		width: '500px',
		height: '500px',
		bottom: '-250px',
		right: '-250px',
		background: `radial-gradient(circle, 
			${theme.palette.common.secondGradient}20 0%, 
			transparent 70%
		)`,
	},

	'.gradient-circle-3': {
		width: '300px',
		height: '300px',
		top: '50%',
		left: '50%',
		transform: 'translate(-50%, -50%)',
		background: `radial-gradient(circle, 
			${theme.palette.common.firstGradient}10 0%, 
			transparent 70%
		)`,
	},

	[theme.breakpoints.down('lg')]: {
		flexDirection: 'column',
		gap: theme.spacing(4),
		padding: theme.spacing(4),
	}
}));

const ImageSection = styled(Box)(({ theme }) => ({
	flex: '1 1 50%',
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
}));

const ImageWrapper = styled(Box)(({ theme }) => ({
	position: 'relative',
	maxWidth: '500px',
	width: '100%',
	borderRadius: '16px',
	overflow: 'hidden',

	'& img': {
		width: '100%',
		height: 'auto',
		display: 'block',
		animation: `${pulse} 5s ease-in-out infinite`,
		transition: 'transform 0.3s ease',
	},

	'&:hover img': {
		transform: 'scale(1.05)',
	}
}));

const TextSection = styled(Box)(({ theme }) => ({
	flex: '1 1 50%',
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(3),
	justifyContent: 'center',

	h2: {
		color: theme.palette.common.firstTypography,
	},

	p: {
		color: theme.palette.common.secondTypography,
		fontSize: '1.1rem',
		lineHeight: 1.6,
	}
}));

const StatsWrapper = styled(Box)(({ theme }) => ({
	display: 'grid',
	gridTemplateColumns: 'repeat(4, 1fr)',
	gap: theme.spacing(4),
	padding: theme.spacing(6),
	borderRadius: '24px',
	backgroundColor: theme.palette.common.boxBg,
	border: `1px solid ${theme.palette.common.boxBorder}`,
	position: 'relative',
	overflow: 'hidden',

	'&::before': {
		content: '""',
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		background: theme.palette.common.boxBg,
		opacity: 0.5,
	},

	[theme.breakpoints.down('md')]: {
		gridTemplateColumns: 'repeat(2, 1fr)',
		gap: theme.spacing(3),
		padding: theme.spacing(3),
	},
}));

const StatItem = styled(Box)(({ theme }) => ({
	position: 'relative',
	textAlign: 'center',
	padding: theme.spacing(2),
	transition: 'transform 0.3s ease',
	cursor: 'pointer',

	'.value': {
		color: theme.palette.primary.main,
		fontWeight: 700,
		marginBottom: theme.spacing(1),
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		gap: theme.spacing(0.5),
	},

	'.label': {
		fontWeight: 500,
		color: theme.palette.common.secondTypography,
		letterSpacing: '0.5px',
	},

	'&:hover': {
		transform: 'translateY(-5px)',
	},
}));

const AnimatedHeader = styled(Box)<{ $isVisible: boolean }>(({ theme, $isVisible }) => ({
	opacity: 0,
	transform: 'translateY(20px)',
	transition: 'all 0.6s ease-out',
	...$isVisible && {
		opacity: 1,
		transform: 'translateY(0)',
	}
}));

const AnimatedContent = styled(ContentContainer)<{ $isVisible: boolean }>(({ theme, $isVisible }) => ({
	opacity: 0,
	transform: 'translateY(20px)',
	transition: 'all 0.6s ease-out 0.2s',
	...$isVisible && {
		opacity: 1,
		transform: 'translateY(0)',
	}
}));

const AnimatedStats = styled(StatsWrapper)<{ $isVisible: boolean }>(({ theme, $isVisible }) => ({
	opacity: 0,
	transform: 'translateY(20px)',
	transition: 'all 0.6s ease-out 0.4s',
	...$isVisible && {
		opacity: 1,
		transform: 'translateY(0)',
	}
}));

export { SportsWinPrizes };