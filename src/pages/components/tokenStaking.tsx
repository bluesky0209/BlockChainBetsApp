import { styled } from "@mui/material/styles";
import { Box, Container, Typography } from "@mui/material";
import { bitmartWhiteImg, fullBkexWhiteImg, mexcWhiteImg } from "../../assets/image";
import { HeaderTitle } from "../../components/typography/typography";
import { SecondaryButton } from "../../components/button/button";
import { AnimatedElement } from "../../components/animation/AnimatedElement";

const descriptions: string[] = [
	"$BCB holders can opt to stake their tokens into the Blockchain App directly, in order to receive $BCB in return, in addition to stable coins as airdrops.",
	"To date, currently 398m $BCB, or 45% circulating supply has been staked into the platform. This leaves a circulating supply of $484m $BCB, less than half the initial 1b total supply.",
	"Support the ecosystem by staking your tokens.",
	"Stake your BCB tokens here and enjoy life-long profit distribution from the growth of Blockchain Bets."
];

const exchanges = [
	// {
	// 	image: bitmartWhiteImg,
	// 	alt: "Bitmart Exchange",
	// 	link: "https://www.bkex.com/trade/BCB_USDT%60"
	// },
	// {
	// 	image: fullBkexWhiteImg,
	// 	alt: "BKEX Exchange",
	// 	link: "https://www.bitmart.com/trade/en-US?layout=basic&theme=dark&symbol=BCB_USDT"
	// },
	{
		image: mexcWhiteImg,
		alt: "MEXC Exchange",
		link: "https://www.mexc.com/exchange/BCB_USDT"
	}
];

const TokenStaking = () => {
	const handleStaking = () => {
		window.open("https://staking.blockchainbets.app/", "_blank");
	}

	const handleExchange = (link: string) => {
		window.open(link, "_blank");
	}

	return (
		<TokenStakingWrapper id="staking">
			<Container maxWidth="xl">
				<TokenStakingContainer>
					<AnimatedElement>
						<HeaderTitle variant="h1">
							Token Staking is live!
						</HeaderTitle>
					</AnimatedElement>

					<ContentWrapper>
						<AnimatedElement delay={0.2}>
							<TextContent>
								<DescriptionList>
									{descriptions.map((desc, idx) => (
										<Typography key={idx} variant="body2">
											{desc}
										</Typography>
									))}
								</DescriptionList>

								<SecondaryButton onClick={handleStaking}>
									<Typography variant="body1">
										Stake $BCB Now!
									</Typography>
								</SecondaryButton>
							</TextContent>
						</AnimatedElement>

						<AnimatedElement delay={0.4}>
							<ExchangeList>
								{exchanges.map((exchange, index) => (
									<ExchangeItem key={index} onClick={() => handleExchange(exchange.link)}>
										<img src={exchange.image} alt={exchange.alt} />
									</ExchangeItem>
								))}
							</ExchangeList>
						</AnimatedElement>
					</ContentWrapper>
				</TokenStakingContainer>
			</Container>
		</TokenStakingWrapper>
	);
};

const TokenStakingWrapper = styled(Box)(({ theme }) => ({
	width: '100%',
	paddingTop: '80px',
	overflow: 'hidden',

	[theme.breakpoints.down('md')]: {
		paddingTop: '60px',
	}
}));

const TokenStakingContainer = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	justifyContent: 'space-evenly',
	minHeight: 'calc(100vh - 80px)',
	padding: `${theme.spacing(5)} 0`,
	gap: theme.spacing(8),

	h1: {
		textAlign: 'center',
	},

	[theme.breakpoints.down('md')]: {
		minHeight: 'unset',
		padding: `${theme.spacing(3)} 0`,
		gap: theme.spacing(5),
	}
}));

const ContentWrapper = styled(Box)(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	flexDirection: 'column',

	margin: '0 auto',
	maxWidth: "1000px",
	padding: theme.spacing(6),

	borderRadius: '24px',
	backgroundColor: theme.palette.common.mainBg,
	border: `1px solid ${theme.palette.common.boxBorder}`,

	[theme.breakpoints.down('md')]: {
		padding: theme.spacing(4),
	}
}));

const TextContent = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(4),
	maxWidth: '800px',
	margin: '0 auto',
}));

const DescriptionList = styled(Box)(({ theme }) => ({
	display: 'flex',
	flexDirection: 'column',
	gap: theme.spacing(2),

	'& > p': {
		color: theme.palette.common.secondTypography,
	}
}));

const ExchangeList = styled(Box)(({ theme }) => ({
	display: 'flex',
	justifyContent: 'center',
	alignItems: 'center',
	gap: theme.spacing(6),
	marginTop: theme.spacing(8),

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(4),
		flexWrap: 'wrap',
	}
}));

const ExchangeItem = styled(Box)(({ theme }) => ({
	cursor: 'pointer',
	'& img': {
		height: '40px',
		opacity: 0.6,
		transition: 'all 0.3s ease',
	},

	'&:hover img': {
		opacity: 1,
		transform: 'translateY(-5px)',
	},

	[theme.breakpoints.down('md')]: {
		'& img': {
			height: '30px',
		}
	}
}));

export { TokenStaking };