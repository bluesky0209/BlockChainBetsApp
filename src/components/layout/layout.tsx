import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

import { Header } from "./header";
import { Footer } from "./footer";

interface LayoutProps {
	children: React.ReactNode
}

const Layout = ({ children }: LayoutProps) => {

	return (
		<LayoutWrapper>
			<Header />
			{children}
			<Footer />
		</LayoutWrapper>
	)
}

const LayoutWrapper = styled(Box)(({ theme }) => ({
	minHeight: "100vh",
	backgroundColor: theme.palette.common.mainBg,
}))

export { Layout }