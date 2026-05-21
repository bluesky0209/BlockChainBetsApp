import { styled } from "@mui/material/styles";
import { Box, Container, Typography, Link } from "@mui/material";
import { logoImg } from "../../assets/image";

const Footer = () => {
	return (
		<FooterWrapper>
			<Container maxWidth="xl">
				<FooterContent>
					<LogoWrapper href="#roadmap">
						<img src={logoImg} alt="BCB Logo" />
					</LogoWrapper>

					<LinksWrapper>
						<Link href="#">
							<Typography variant="body2">
								© 2025 BCB
							</Typography>
						</Link>

						<Link href="https://bcb.io/app/privacy/1#">
							<Typography variant="body2">
								Terms and conditions
							</Typography>
						</Link>

						<Link href="https://bcb.io/app/privacy/1#">
							<Typography variant="body2">
								Privacy policy
							</Typography>
						</Link>
					</LinksWrapper>
				</FooterContent>
			</Container>
		</FooterWrapper>
	)
}

const FooterWrapper = styled(Box)(({ theme }) => ({
	marginTop: theme.spacing(6),
	backgroundColor: theme.palette.common.footerBg,
	borderTop: `1px solid ${theme.palette.common.boxBorder}`,

	[theme.breakpoints.down('md')]: {
		marginTop: theme.spacing(3),
	}
}))

const FooterContent = styled(Box)(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'space-between',
	padding: `${theme.spacing(2)} 0`,
	gap: theme.spacing(3),
	minHeight: '80px',

	p: {
		color: theme.palette.common.secondTypography,
	},

	[theme.breakpoints.down('md')]: {
		flexDirection: 'column',
		padding: theme.spacing(3),
		gap: theme.spacing(2),
		minHeight: '60px',
	}
}))

const LogoWrapper = styled("a")(({ theme }) => ({
	height: '35px',
	display: 'flex',
	alignItems: 'center',
	cursor: 'pointer',

	'& img': {
		height: '100%',
		width: 'auto',
	},

	[theme.breakpoints.down('md')]: {
		height: '30px',
	}
}))

const LinksWrapper = styled(Box)(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	gap: theme.spacing(4),

	'a': {
		textDecoration: 'none',
	},

	p: {
		textDecoration: 'none',
		color: theme.palette.common.secondTypography,
		transition: 'color 0.3s ease',

		'&:hover': {
			color: theme.palette.common.firstTypography,
		}
	},

	[theme.breakpoints.down('md')]: {
		gap: theme.spacing(2),
		flexDirection: 'column',
		justifyContent: 'center',
		textAlign: 'center',
	}
}))

export { Footer }