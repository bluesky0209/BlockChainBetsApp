import { useState } from "react";
import { styled } from "@mui/material/styles";
import { Box, Container, IconButton, Typography, useMediaQuery } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';

import { logoImg } from "../../assets/image";
import { PrimaryButton } from "../button/button";
import { Menu, MenuItem } from "../menu/menu";

const headerItems: HeaderItem[] = [
	{ label: "Staking", href: "#staking" },
	{ label: "Discover", href: "#discover" },
	{ label: "Community", href: "#features" },
]

const Header = () => {
	const isMobile = useMediaQuery('(max-width:768px)');
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

	const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
		setAnchorEl(event.currentTarget);
	}

	const handleClose = () => {
		setAnchorEl(null);
	}

	const handleLaunchApp = () => {
		window.open("https://bcb.io/", "_blank");
	}

	return (
		<HeaderWrapper>
			<Container maxWidth="xl">
				<HeaderContainer>
					{/* Logo */}
					<LogoWrapper href="#roadmap">
						<img src={logoImg} alt="logo" height="40" />
					</LogoWrapper>

					{/* Desktop Menu */}
					<DesktopMenuWrapper>
						{headerItems.map((item, index) => (
							<a href={item.href} key={index}>
								<MenuItem>
									<Typography key={index} variant="body1">
										{item.label}
									</Typography>
								</MenuItem>
							</a>
						))}
					</DesktopMenuWrapper>

					{!isMobile && (
						<PrimaryButton onClick={handleLaunchApp}>
							<Typography variant="body1">Launch App</Typography>
						</PrimaryButton>
					)}

					{/* Mobile Menu */}
					<MobileMenuWrapper>
						<IconButton size="large" edge="start"
							onClick={handleMenu}
							aria-label="menu"
						>
							<MenuIcon />
						</IconButton>

						<Menu anchorEl={anchorEl}
							open={Boolean(anchorEl)} onClose={handleClose}
							MenuListProps={{ 'aria-labelledby': 'basic-button' }}
						>
							{headerItems.map((item, index) => (
								<a href={item.href} key={index}>
									<MenuItem onClick={handleClose}>
										{item.label}
									</MenuItem>
								</a>
							))}

							<PrimaryButton fullWidth onClick={() => { handleLaunchApp(); handleClose(); }}>
								<Typography variant="body1">Launch App</Typography>
							</PrimaryButton>
						</Menu>
					</MobileMenuWrapper>
				</HeaderContainer>
			</Container>
		</HeaderWrapper>
	)
}

const HeaderWrapper = styled(Box)(({ theme }) => ({
	position: 'fixed',
	top: 0, left: 0, right: 0,
	zIndex: theme.zIndex.appBar,

	display: 'flex',
	alignItems: 'center',

	backdropFilter: "blur(10px)",
	// backgroundColor: theme.palette.common.mainBg,
	borderBottom: `1px solid ${theme.palette.common.headerShadow}`,
	boxShadow: `0px 0px 10px ${theme.palette.common.headerShadow}`,
}))

const HeaderContainer = styled(Box)(({ theme }) => ({
	flex: 1,
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'space-between',

	height: "80px",
	backgroundFilter: "blur(10px)",

	[theme.breakpoints.down('md')]: {
		height: "60px",
	}
}))

const LogoWrapper = styled("a")(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',
	height: "100%",
	padding: "15px 0px",
	cursor: 'pointer',

	img: {
		height: "90%",
	},

	[theme.breakpoints.down('md')]: {
		padding: '10px 0px',
	}
}))

const DesktopMenuWrapper = styled(Box)(({ theme }) => ({
	gap: '5px',
	display: 'flex',
	alignItems: 'center',
	height: '100%',

	a: {
		height: '100%',
		textDecoration: 'none',
	},

	[theme.breakpoints.down('md')]: {
		display: 'none',
	},
}))

const MobileMenuWrapper = styled(Box)(({ theme }) => ({
	display: 'flex',
	alignItems: 'center',

	[theme.breakpoints.up('md')]: {
		display: 'none',
	},
}))

export { Header }