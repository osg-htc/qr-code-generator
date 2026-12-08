'use client';

import { useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';
import { Box, Paper, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { QRCodeSVG } from 'qrcode.react';

const QR_SIZE = 256;

/**
 * Name of the parameter that carries the text to encode, in the query string
 * (`/?text=hello`) or the fragment (`/#text=hello`).
 */
const TEXT_PARAM = 'text';

const subscribeToHash = (onChange: () => void) => {
	window.addEventListener('hashchange', onChange);
	return () => window.removeEventListener('hashchange', onChange);
};
const getHash = () => window.location.hash;
// There is no fragment at build time; the real one is read once hydrated.
const getServerHash = () => '';

/**
 * The text a URL fragment carries: `#text=…` reads that parameter, anything
 * else is taken whole as the text (`#hello`). The fragment is never sent to
 * the server, which makes it the safer place for a secret.
 */
function textFromHash(hash: string): string | null {
	const fragment = hash.replace(/^#/, '');
	if (!fragment) return null;
	if (fragment.startsWith(`${TEXT_PARAM}=`)) {
		return new URLSearchParams(fragment).get(TEXT_PARAM);
	}
	try {
		return decodeURIComponent(fragment);
	} catch {
		// Malformed percent-encoding: use it as typed rather than failing.
		return fragment;
	}
}

/**
 * Draws the text from the URL fragment, or failing that the `?text=` query
 * parameter, as a QR code. Everything happens in the browser; the text is
 * never sent anywhere.
 */
export default function QrCodeView() {
	const theme = useTheme();
	const queryValue = useSearchParams().get(TEXT_PARAM);
	const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
	const value = textFromHash(hash) ?? queryValue ?? '';

	return (
		<Paper
			variant="outlined"
			sx={{
				p: 3,
				borderTop: 6,
				borderTopColor: 'primary.main',
				lineHeight: 0,
			}}
		>
			{value ? (
				<QRCodeSVG
					value={value}
					size={QR_SIZE}
					level="M"
					marginSize={0}
					fgColor={theme.palette.secondary.main}
					bgColor="#ffffff"
					title="Generated QR code"
				/>
			) : (
				<Box
					sx={{
						width: QR_SIZE,
						height: QR_SIZE,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						p: 2,
						border: 2,
						borderStyle: 'dashed',
						borderColor: 'divider',
						borderRadius: 1,
						textAlign: 'center',
					}}
				>
					<Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.5 }}>
						No text to encode. Add it to the URL as <code>#text=…</code>
					</Typography>
				</Box>
			)}
		</Paper>
	);
}
