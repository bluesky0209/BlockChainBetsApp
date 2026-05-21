import { styled } from "@mui/material/styles";
import { Box, Container, Typography } from "@mui/material";
import { backgroundFloat } from "../../components/animation/keyframes";
import { heroLittleCirclesImg, heroSquaresImg, heroWatermarkImg, icons } from "../../assets/image";
import { HeaderTitle } from "../../components/typography/typography";
import { AnimatedElement } from "../../components/animation/AnimatedElement";

const featuresList: FeatureData[] = [
	{
		icon: icons.rewards(),
		title: "INSTANT PAYOUTS AND REWARDS",
		descriptions: "Along with great odds, instant payouts and a variety of games, $BCB also offers great signup bonuses and rewards to players!"
	},
	{
		icon: icons.community(),
		title: "100% OF PROFITS TO THE COMMUNITY",
		descriptions: 'Living by the "for the community, by the community" principal, $BCB shares 100% of profits generated on its platform to its stakers.'
	},
	{
		icon: icons.decentralised(),
		title: "TRULY DECENTRALISED",
		descriptions: "BCB is completely decentralised in its truest form, giving users the best DeFi experience."
	}, {
		icon: icons.required(),
		title: "NO KYC REQUIRED",
		descriptions: "BCB requires no KYC or other identity verification details from the users. We don't store any personal information either."
	}
]

const Features = () => {
	return (
		<FeaturesWrapper id="features">
			<HeroSquares src={heroSquaresImg} alt="" />
			<HeroLittleCircles src={heroLittleCirclesImg} alt="" />

			<Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
				<ContentWrapper>
					<AnimatedElement>
						<HeaderTitle variant="h1">
							Easy to use platform with great features
						</HeaderTitle>
					</AnimatedElement>

					<AnimatedElement delay={0.2}>
						<Typography variant="h5" component="h4">
							State-of-the-art tech, created to challenge global betting platforms
						</Typography>
					</AnimatedElement>

					<FeaturesGrid>
						{featuresList.map((feature, index) => (
							<AnimatedElement 
								key={index} 
								delay={0.2 * index}
								animation={index % 2 === 0 ? 'fadeInLeft' : 'fadeInRight'}
							>
								<FeatureCard>
									<IconWrapper>
										{feature.icon}
									</IconWrapper>
									<TextContent>
										<Typography variant="h5">{feature.title}</Typography>
										<Typography variant="body1">{feature.descriptions}</Typography>
									</TextContent>
								</FeatureCard>
							</AnimatedElement>
						))}
					</FeaturesGrid>
				</ContentWrapper>
			</Container>
		</FeaturesWrapper>
	)
}

// Enhanced styled components
const FeaturesWrapper = styled(Box)(({ theme }) => ({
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

const ContentWrapper = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(5),
	minHeight: 'calc(100vh - 80px)',
	padding: `${theme.spacing(3)} 0px`,

	h1: {
		textAlign: 'center',
	},

	h4: {
		textAlign: 'center',
		maxWidth: '800px', margin: '0 auto',
		color: theme.palette.common.secondTypography,
		marginBottom: theme.spacing(1),
	},

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(3),
		minHeight: "unset",
	}
}));

const FeaturesGrid = styled(Box)(({ theme }) => ({
	display: 'grid',
	gridTemplateColumns: 'repeat(2, 1fr)',
	gap: theme.spacing(3),
	marginTop: theme.spacing(4),

	[theme.breakpoints.down('md')]: {
		gridTemplateColumns: '1fr',
		gap: theme.spacing(2),
		marginTop: theme.spacing(2),
	}
}));

const FeatureCard = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(3),
	padding: theme.spacing(4),

	borderRadius: '24px',
	backgroundColor: theme.palette.common.mainBg,
	border: `1px solid ${theme.palette.common.boxBorder}`,
	transition: 'transform 0.3s ease',
	cursor: 'pointer',

	'&:hover': {
		transform: 'translateY(-5px)',
	},

	[theme.breakpoints.down('md')]: {
		padding: theme.spacing(2),
		gap: theme.spacing(2),
	}
}));

const IconWrapper = styled(Box)(({ theme }) => ({
	width: '60px',
	height: '60px',
	svg: {
		width: '100%',
		height: '100%',
	},

	[theme.breakpoints.down('md')]: {
		width: '40px',
		height: '40px',
	}
}))

const TextContent = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(2),

	h5: {
		color: theme.palette.common.firstTypography,
		fontWeight: 700,
	},

	p: {
		color: theme.palette.common.secondTypography,
	},

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(1),
	}
}));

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

export { Features };