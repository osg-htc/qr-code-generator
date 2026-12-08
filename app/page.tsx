import { Suspense } from 'react';
import { Alert, Box, Container, Paper, Stack, Typography } from '@mui/material';
import { Security, WarningAmber } from '@mui/icons-material';

import GridBackground from '@/components/GridBackground';
import QrCodeView from '@/app/view';
import OsgLogo from '@/public/logos/osg_logo.svg';

/** Width of the OSG logo at the bottom of the page; its height is about half. */
const LOGO_WIDTH = 160;
/** Gap between the logo and the bottom of the page. */
const LOGO_BOTTOM = 20;

export default function Home() {
	return (
		<GridBackground>
			<Container
				maxWidth="sm"
				sx={{
					pt: { xs: 4, md: 8 },
					// Keep the card clear of the logo below it on short screens.
					pb: `${LOGO_BOTTOM + LOGO_WIDTH / 2 + 32}px`,
				}}
			>
				<Paper
					elevation={0}
					sx={{
						p: { xs: 3, sm: 5 },
						borderRadius: 3,
						border: 1,
						borderColor: 'rgb(246 163 42 / 0.35)',
						boxShadow: '0 0 48px rgb(246 163 42 / 0.25)',
					}}
				>
					{/* Not shown, but kept for screen readers so the page still has a heading.
					    Outside the Stack so its spacing doesn't push the QR code down. */}
					<Typography
						component="h1"
						sx={{
							position: 'absolute',
							width: '1px',
							height: '1px',
							overflow: 'hidden',
							clip: 'rect(0 0 0 0)',
							whiteSpace: 'nowrap',
						}}
					>
						QR Code Generator
					</Typography>
					<Stack spacing={4} sx={{ alignItems: 'center' }}>
						{/* Reading the query string opts this subtree out of static
						    rendering, so it needs a Suspense boundary in an export build. */}
						<Suspense>
							<QrCodeView />
						</Suspense>
						<Stack spacing={2} sx={{ width: '100%' }}>
							<Alert severity="info" icon={<Security />}>
								<strong>Privacy notice:</strong> This QR code is generated entirely in your browser.
								The code is never stored on any server.
							</Alert>
							<Alert severity="warning" icon={<WarningAmber />}>
								<strong>Security warning:</strong> This QR code contains secrets and should not be
								shared.
							</Alert>
						</Stack>
					</Stack>
				</Paper>
			</Container>
			<Box
				component="img"
				src={OsgLogo.src}
				alt="OSG"
				sx={{
					position: 'absolute',
					bottom: `${LOGO_BOTTOM}px`,
					left: '50%',
					transform: 'translateX(-50%)',
					width: LOGO_WIDTH,
					height: 'auto',
				}}
			/>
		</GridBackground>
	);
}
