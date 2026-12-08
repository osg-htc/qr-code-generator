import type { Metadata } from "next";

import {Box} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import CssBaseline from '@mui/material/CssBaseline';
import { osgTheme as theme, osgFonts as fonts } from "@chtc/web-components/themes"

import "./globals.css"
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
	title: siteConfig.name,
	description: siteConfig.description,
	applicationName: siteConfig.name,
	openGraph: {
		type: "website",
		siteName: siteConfig.name,
		locale: siteConfig.locale,
	},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fonts.map(font => font.className).join(' ')}>
      <AppRouterCacheProvider>
        {/*
          ThemeProvider has to wrap CssBaseline and the body Box, not just the
          page content: both read from the theme, and outside the provider they
          resolve against MUI's default one.
        */}
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Box component={"body"} sx={{ margin: 0, padding: 0, bgcolor: 'background.default', color: 'text.primary', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
						<Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
							{children}
						</Box>
          </Box>
        </ThemeProvider>
      </AppRouterCacheProvider>
    </html>
  );
}
