import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";

import { Hero } from "./components/hero";
import { Blogs } from "./components/blogs";
import { Layout } from "../components/layout/layout";
import { SportsWinPrizes } from "./components/sportsWinPrizes";
import { TokenStaking } from "./components/tokenStaking";
import { Features } from "./components/features";
import Poster from "./components/poster";

const Dashboard = () => {
	return (
		<Layout>
			<DashboardContainer>
				<Hero />
				<SportsWinPrizes />
				<Poster />
				<Blogs />
				<TokenStaking />
				<Features />
			</DashboardContainer>
		</Layout>
	)
}

const DashboardContainer = styled(Box)(({ theme }) => ({
	display: "flex",
	flexDirection: "column",
}))

export { Dashboard };