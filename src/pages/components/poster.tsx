import { useState } from 'react';
import { styled } from "@mui/material/styles";
import { Box, Container, Typography, Grid, Skeleton } from "@mui/material";

import { pokerImg, marketImg } from "../../assets/image";
import { AnimatedElement } from "../../components/animation/AnimatedElement";
import { HeaderTitle } from "../../components/typography/typography";
import { SecondaryButton } from "../../components/button/button";

const posterData = [
	{
		image: pokerImg,
		title: "Professional Poker",
		description: "Experience the thrill of high-stakes poker with our professional platform.",
		delay: 0.2
	},
	{
		image: marketImg,
		title: "Market Analysis",
		description: "Deep dive into market trends with our advanced analytics tools.",
		delay: 0.4
	}
];

const Poster = () => {
	const [isHovered, setIsHovered] = useState<number | null>(null);

	return (
		<PosterWrapper id="poster">
			<Container maxWidth="xl">
				<ContentWrapper>
					<AnimatedElement animation="fadeInUp" delay={0.1}>
						<HeaderTitle variant="h2">
							Professional Gaming Experience
						</HeaderTitle>
					</AnimatedElement>

					<Grid container spacing={4} justifyContent="center">
						{posterData.map((item, index) => (
							<Grid item xs={12} md={6} key={index}>
								<AnimatedElement className="poster-card" animation="fadeInUp" delay={item.delay}>
									<PosterCard onMouseEnter={() => setIsHovered(index)} onMouseLeave={() => setIsHovered(null)}>
										<ImageWrapper>
											<StyledImage src={item.image} alt={item.title} $isHovered={isHovered === index} />
											<ImageOverlay $isHovered={isHovered === index} />
										</ImageWrapper>

										<CardContent>
											{/* <Skeleton variant="rounded" width="60%" height={35} component="h3" /> */}
											{/* <Typography variant="h4" component="h3">
												{item.title}
											</Typography> */}

											{/* <Skeleton variant="rounded" width="90%" height={25} component="p" /> */}
											{/* <Typography variant="body1" >
												{item.description}
											</Typography> */}

											<SecondaryButton>
												<Typography variant="h6">Coming Soon</Typography>
											</SecondaryButton>
										</CardContent>
									</PosterCard>
								</AnimatedElement>
							</Grid>
						))}
					</Grid>
				</ContentWrapper>
			</Container>
		</PosterWrapper>
	);
};

const PosterWrapper = styled(Box)(({ theme }) => ({
	paddingTop: '80px',
	width: '100%',
	height: '100%',

	[theme.breakpoints.down('md')]: {
		paddingTop: '60px',
	}
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'space-evenly',
	gap: theme.spacing(8),
	minHeight: 'calc(100vh - 80px)',
	padding: `${theme.spacing(3)} 0 0 0`,

	h2: {
		textAlign: 'center',
	},

	".poster-card": {
		height: '100%',
	},

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(5),
		minHeight: "unset",
	}
}));

const PosterCard = styled(Box)(({ theme }) => ({
	background: theme.palette.common.boxBg,
	boxShadow: `0 8px 32px ${theme.palette.common.black}`,
	transition: 'transform 0.3s ease-in-out',

	display: 'flex',
	flexDirection: 'column',

	height: '100%',
	borderRadius: '16px',
	cursor: 'pointer',


	'&:hover': {
		transform: 'translateY(-8px)',
	}
}));

const ImageWrapper = styled(Box)({
	position: 'relative',
	paddingTop: '56.25%', // 16:9 aspect ratio
	overflow: 'hidden',
	borderRadius: '16px 16px 0 0',
});

const StyledImage = styled('img')<{ $isHovered: boolean }>(({ $isHovered }) => ({
	position: 'absolute',
	top: 0,
	left: 0,
	width: '100%',
	height: '100%',
	objectFit: 'cover',
	transition: 'transform 0.6s ease-in-out',
	transform: $isHovered ? 'scale(1.1)' : 'scale(1)',
}));

const ImageOverlay = styled(Box)<{ $isHovered: boolean }>(({ theme, $isHovered }) => ({
	position: 'absolute',
	top: 0,
	left: 0,
	right: 0,
	bottom: 0,
	background: 'rgba(0,0,0,0.4)',
	opacity: $isHovered ? 1 : 0,
	transition: 'opacity 0.3s ease-in-out',
}));

const CardContent = styled(Box)(({ theme }) => ({
	flex: 1,
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'space-between',
	gap: theme.spacing(3),
	padding: theme.spacing(4),
	textAlign: 'center',

	h3: {
		paddingBottom: theme.spacing(1),
		margin: theme.spacing(0),
	},

	p: {
		color: theme.palette.common.secondTypography,
		margin: theme.spacing(0),
	},

	[theme.breakpoints.down('md')]: {
		padding: theme.spacing(3),
		gap: theme.spacing(2),
	}
}));

export default Poster;
