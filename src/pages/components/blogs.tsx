import { styled } from "@mui/material/styles";
import { Box, Container, Typography } from "@mui/material";
import { backgroundFloat, pulse } from "../../components/animation/keyframes";
import { HeaderTitle } from "../../components/typography/typography";
import { pieChartImg, walletFloatingImg, walletImg } from "../../assets/image";
import { AnimatedElement } from "../../components/animation/AnimatedElement";

const blogDatas: BlogData[] = [
	{
		image: pieChartImg,
		title: "Blockchain Bets has a total of fixed supply of 1 billion tokens, which can be broken down as follows:",
		descriptions: [
			' ► 878m in Circulation',
			' ► 122m in Burned',
			' ► 44m currently in Exchange Reserves (From Locked)',
		],
	}, {
		image: walletImg,
		title: "The legacy of $BCB",
		descriptions: [
			"Blockchain Bets ($BCB) was born from World Cup Inu ($WCI), a betting platform dedicated to providing decentralised betting odds for the FIFA 2022 Qatar World Cup. After significant success test piloting the platform, $BCB has continued to embody the spirit of true decentralized betting. World Cup Inu started to unite all football fans in DeFi under one umbrella, achieving an amazing feat in reaching an a market cap of of $35M within a month of launching during the bear market.",
			"$BCB now aims to take that to the next level, aiming to become the biggest decentralised, cross-chain compatible, KYC-free betting platform that is accessible to the world."
		],
	}, {
		image: walletFloatingImg,
		title: "$BCB reflects the true spirit of decentralization and ensures a safe, secure environment for the users.",
		descriptions: [
			'$BCB has been fully audited by Certik, a comprehensive security assessment of smart contracts and blockchain code to identify vulnerabilities and recommends ways to fix them. It is recognised as a market-leading provider of KYC and end-to-end security solutions for project teams. The platform had no serious risks noted, demonstrating the gold standards we set ourselves.'
		],
	},
]

const Blogs = () => {
	return (
		<BlogsWrapper id="discover">
			<Container maxWidth="xl">
				<BlogsContainer>
					<AnimatedElement>
						<HeaderTitle variant="h1" className="gradient-text">
							Discover Our Ecosystem
						</HeaderTitle>
					</AnimatedElement>

					<BlogGrid>
						{blogDatas.map((blog, index) => (
							<AnimatedElement key={index} delay={0.2 * index}>
								<BlogCard>
									<CardContent>
										<ImageWrapper>
											<ImageOverlay src={blog.image} className="overlay" />
											<img src={blog.image} alt="" />
										</ImageWrapper>

										<TextContent>
											<HeaderTitle variant="h4" className="title">
												{blog.title}
											</HeaderTitle>

											<DescriptionList>
												{blog.descriptions.map((desc, idx) => (
													<Typography key={idx} variant="body1">
														{desc}
													</Typography>
												))}
											</DescriptionList>
										</TextContent>
									</CardContent>
								</BlogCard>
							</AnimatedElement>
						))}
					</BlogGrid>
				</BlogsContainer>
			</Container>
		</BlogsWrapper>
	)
}

const BlogsWrapper = styled(Box)(({ theme }) => ({
	width: '100%',
	paddingTop: '80px',
	overflow: 'hidden',
	backgroundColor: theme.palette.common.mainBg,

	[theme.breakpoints.down('md')]: {
		paddingTop: '60px',
	}
}));

const BlogsContainer = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(8),
	padding: `${theme.spacing(5)} 0 0 0`,

	'.gradient-text': {
		background: `linear-gradient(135deg, 
			${theme.palette.primary.main}, 
			${theme.palette.secondary.main}
		)`,
		WebkitBackgroundClip: 'text',
		WebkitTextFillColor: 'transparent',
		textAlign: 'center',
		marginBottom: theme.spacing(4),
	},

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(5),
		padding: `${theme.spacing(3)} 0 0 0`,
	}
}));

const BlogGrid = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(4),
	maxWidth: '1000px',
	margin: '0 auto',
}));

const BlogCard = styled(Box)(({ theme }) => ({
	position: 'relative',
	borderRadius: '24px',
	overflow: 'hidden',
	backgroundColor: theme.palette.common.boxBg,
	border: `1px solid ${theme.palette.common.boxBorder}`,
	transition: 'all 0.3s ease',
	cursor: 'pointer',

	'&:hover': {
		transform: 'translateY(-5px)',
		'& img:not(.overlay)': {
			transform: 'scale(1.05)',
		},
	}
}));

const CardContent = styled(Box)(({ theme }) => ({
	position: 'relative',
	padding: theme.spacing(4),
	display: 'flex',
	gap: theme.spacing(4),
	zIndex: 1,

	[theme.breakpoints.down('md')]: {
		flexDirection: 'column',
		padding: theme.spacing(3),
		gap: theme.spacing(3),
	}
}));

const ImageWrapper = styled(Box)(({ theme }) => ({
	position: 'relative',
	flex: '0 0 300px',
	borderRadius: '16px',

	'& img:not(.overlay)': {
		width: '100%',
		height: 'auto',
		display: 'block',
		transition: 'transform 0.5s ease-in-out',
		animation: `${pulse} 5s linear infinite`,
	},

	[theme.breakpoints.down('md')]: {
		flex: '1 1 auto',
	}
}));

const ImageOverlay = styled('img')(({ theme }) => ({
	position: 'absolute',
	top: '30px',
	left: '-10px',
	width: '100%',
	height: '100%',
	objectFit: 'cover',
	filter: 'blur(20px) !important',
	opacity: 0.5,
	animation: `${pulse} 5s linear infinite`,
}));

const TextContent = styled(Box)(({ theme }) => ({
	flex: '1 1 auto',
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(3),

	'.title': {
		fontWeight: 700,
		opacity: 0.8,
	},

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(2),
	}
}));

const DescriptionList = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(2),

	'& > p': {
		color: theme.palette.common.secondTypography,
		fontSize: '1rem',
		lineHeight: 1.6,
	}
}));

export { Blogs };