import CountUp from "react-countup";
import { styled } from "@mui/material/styles";
import { Box, Container, Typography, Stack } from "@mui/material";

import { PrimaryButton } from "../../components/button/button";
import { HeaderTitle } from "../../components/typography/typography";
import { dashboardDesktopImg, dashboardMobileImg } from "../../assets/image";
import { heroLittleCirclesImg, heroSquaresImg, heroWatermarkImg } from "../../assets/image";
import { fadeInUp, backgroundFloat, imageFloat } from "../../components/animation/keyframes";
import { useScrollAnimation } from "../../utils/scrollAnimation";

const stats = [
	{ value: 100, mark: "", suffix: "K+", label: "Active Users" },
	{ value: 10, mark: "$", suffix: "M+", label: "Total Volume" },
	{ value: 50, mark: "$", suffix: "M+", label: "Winning Prize" },
];

const Hero = () => {
	const { ref: contentRef, inView: contentInView } = useScrollAnimation();

	const handleBuy = () => {
		window.open("https://app.uniswap.org/swap?outputCurrency=0x2d886570A0dA04885bfD6eb48eD8b8ff01A0eb7e", "_blank");
	}

	const handleChart = () => {
		window.open("https://www.dextools.io/app/en/ether/pair-explorer/0x3beeab9d5624e487045e01d12332975204a04a8a", "_blank");
	}

	return (
		<HeroWrapper id="roadmap">
			<HeroSquares src={heroSquaresImg} alt="" />
			<HeroLittleCircles src={heroLittleCirclesImg} alt="" />

			<Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
				<ContentWrapper ref={contentRef} $isVisible={contentInView}>
					<TextContent>
						<AnimatedTitle variant="h1">
							WELCOME TO BLOCKCHAIN BETS
						</AnimatedTitle>

						<AnimatedSubtitle variant="body1">
							The one stop decentralized sports betting & online casino platform. Play your favorite games and win big.
						</AnimatedSubtitle>

						<AnimatedStatsWrapper sx={{ display: { xs: "none", xl: "flex" } }}>
							{stats.map((stat, index) => (
								<AnimatedStatItem
									key={index}
									style={{ animationDelay: `${0.4 + index * 0.2}s` }}
								>
									<Typography variant="h3">
										{stat.mark}
										<CountUp
											start={0}
											end={stat.value}
											duration={5}
											separator=","
											decimals={0}
											decimal="."
											suffix={stat.suffix}
										/>
									</Typography>

									<Typography variant="body2">
										{stat.label}
									</Typography>
								</AnimatedStatItem>
							))}
						</AnimatedStatsWrapper>

						<AnimatedButtonGroup sx={{ display: { xs: "none", xl: "flex" } }}>
							<PrimaryButton onClick={handleBuy}>
								<Typography variant="h6">Buy</Typography>
							</PrimaryButton>

							<PrimaryButton onClick={handleChart}>
								<Typography variant="h6">Chart</Typography>
							</PrimaryButton>
						</AnimatedButtonGroup>
					</TextContent>

					<AnimatedImageWrapper>
						<MainImage>
							<img src={dashboardDesktopImg} alt="Dashboard Preview" />
						</MainImage>
						<OverlayImage>
							<img src={dashboardMobileImg} alt="Mobile Preview" />
						</OverlayImage>
					</AnimatedImageWrapper>

					<ButtonGroup sx={{ display: { xs: "flex", xl: "none" } }}>
						<PrimaryButton onClick={handleBuy}>
							<Typography variant="h6">Buy</Typography>
						</PrimaryButton>

						<PrimaryButton onClick={handleChart}>
							<Typography variant="h6">Chart</Typography>
						</PrimaryButton>
					</ButtonGroup>
				</ContentWrapper>
			</Container>
		</HeroWrapper>
	);
};

// Enhanced styled components
const HeroWrapper = styled(Box)(({ theme }) => ({
	paddingTop: '80px',
	width: '100%', height: '100%',

	position: 'relative',
	overflow: 'hidden',

	backgroundImage: `url(${heroWatermarkImg})`,
	backgroundRepeat: 'no-repeat',
	backgroundSize: '100% 100%',

	[theme.breakpoints.down('md')]: {
		paddingTop: '60px',
	}
}));

const ContentWrapper = styled(Box)<{ $isVisible: boolean }>(({ theme, $isVisible }) => ({
	display: 'flex',
	alignItems: 'center',
	gap: theme.spacing(5),
	minHeight: 'calc(100vh - 80px)',
	padding: `${theme.spacing(5)} 0px`,


	[theme.breakpoints.down("xl")]: {
		flexDirection: "column",
		justifyContent: "space-evenly",
		textAlign: 'center',
	},

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(3),
		gridTemplateColumns: '1fr',
		padding: `${theme.spacing(3)} 0px 0px 0px`,
		minHeight: "unset",
		textAlign: 'center',
	},

	opacity: 0,
	transform: 'translateY(20px)',
	transition: 'all 0.6s ease-out',
	...$isVisible && {
		opacity: 1,
		transform: 'translateY(0)',
	}
}));

const TextContent = styled(Box)(({ theme }) => ({
	display: "flex",
	flexDirection: "column",
	gap: theme.spacing(5),
	maxWidth: "500px",

	h3: {
		fontWeight: 700,
		color: theme.palette.common.secondTypography,
	},

	p: {
		maxWidth: '90%',
		color: theme.palette.common.secondTypography,
	},

	[theme.breakpoints.down('xl')]: {
		gap: theme.spacing(3),
	},

	[theme.breakpoints.down('md')]: {
		p: {
			maxWidth: '100%',
		}
	},
}))

// New Stats Section
const StatsWrapper = styled(Box)(({ theme }) => ({
	display: 'flex',
	gap: theme.spacing(6),

	[theme.breakpoints.down('md')]: {
		justifyContent: 'center',
		gap: theme.spacing(4),
	}
}));

const ButtonGroup = styled(Stack)(({ theme }) => ({
	flexDirection: 'row',
	gap: theme.spacing(3),

	".MuiButtonBase-root": {
		minWidth: '200px',
	},

	[theme.breakpoints.down('md')]: {
		width: '100%',
		justifyContent: 'center',
		marginTop: theme.spacing(3),

		".MuiButtonBase-root": {
			flex: 1,
			minWidth: 'unset',
		},
	}
}));

const CompositeImageWrapper = styled(Box)(({ theme }) => ({
	flex: 1,
	display: 'flex',
	alignItems: 'center',
	position: 'relative',
	transform: "scale(1.1)",
	maxWidth: '800px',

	[theme.breakpoints.down("xl")]: {
		transform: "scale(1.0)",
		flex: 0,
	}
}));

const MainImage = styled(Box)(({ theme }) => ({
	zIndex: 1,
	position: 'relative',

	width: 'calc(100% - 20px)',
	backgroundColor: theme.palette.common.black,
	borderRadius: '15px 15px 0px 0px',
	padding: '5px 5px 0px 5px',

	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',

	img: {
		width: '100%',
		height: 'auto',
		borderRadius: '15px 15px 0px 0px',
	},
	opacity: 0,
	transform: 'translateY(20px)',
	animation: `${fadeInUp} 0.8s ease-out forwards 0.6s, ${imageFloat} 5s linear infinite`,
	animationDelay: '0.5s',

	[theme.breakpoints.down('md')]: {
		borderRadius: '15px',
		width: '100%',

		img: {
			borderRadius: '15px',
		}
	}
}));

const OverlayImage = styled(Box)(({ theme }) => ({
	zIndex: 2,
	position: 'absolute',
	right: '0px', bottom: '0px',

	height: '90%',
	borderRadius: '15px 15px 0px 0px',
	backgroundColor: theme.palette.common.black,
	padding: '5px 5px 0px 5px',

	img: {
		width: 'auto',
		height: '100%',
		borderRadius: '15px 15px 0px 0px',
	},
	opacity: 0,
	transform: 'translateY(20px)',
	animation: `${fadeInUp} 0.8s ease-out forwards 0.8s, ${imageFloat} 5s linear infinite`,
	animationDelay: '0.5s',

	[theme.breakpoints.down('md')]: {
		borderRadius: '15px',
		right: "10px",

		img: {
			borderRadius: '15px',
		}
	}
}));

// Animated Components
const AnimatedTitle = styled(HeaderTitle)`
	animation: ${fadeInUp} 0.6s ease-out forwards;
`;

const AnimatedSubtitle = styled(Typography)`
	animation: ${fadeInUp} 0.6s ease-out forwards;
	animation-delay: 0.2s;
	opacity: 0;
`;

const AnimatedStatsWrapper = styled(StatsWrapper)`
	animation: ${fadeInUp} 0.6s ease-out forwards;
	animation-delay: 0.4s;
	opacity: 0;
`;

const AnimatedStatItem = styled(Box)`
	flex: 1;
	opacity: 0;
	animation: ${fadeInUp} 0.6s ease-out forwards;
`;

const AnimatedButtonGroup = styled(ButtonGroup)`
	opacity: 0;
	animation: ${fadeInUp} 0.6s ease-out forwards;
	animation-delay: 0.6s;
`;

const AnimatedImageWrapper = styled(CompositeImageWrapper)`
	opacity: 0;
	animation: ${fadeInUp} 0.8s ease-out forwards;
	animation-delay: 0.4s;
`;

const HeroLittleCircles = styled('img')(({ theme }) => ({
	zIndex: 0,
	position: 'absolute',
	top: '100px', left: '10px',
	width: '100%', height: 'auto',
	animation: `${backgroundFloat} 5s linear infinite`,
	maxWidth: 'calc(100% - 30px)', maxHeight: 'calc(100% - 120px)',
}));

const HeroSquares = styled('img')(({ theme }) => ({
	zIndex: 0,
	position: 'absolute',
	left: '0px', bottom: '30px',
	width: '100%', height: 'auto',
	animation: `${backgroundFloat} 5s linear infinite`,
	maxWidth: 'calc(100% - 20px)', maxHeight: 'calc(100% - 50px)',
}));

export { Hero };