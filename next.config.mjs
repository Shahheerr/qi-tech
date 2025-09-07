/** @type {import('next').NextConfig} */
const nextConfig = {
	eslint: {
		// temporarily allow builds even when ESLint errors are present
		ignoreDuringBuilds: true,
	},
	typescript: {
		// temporarily allow builds even when TypeScript type errors are present
		ignoreBuildErrors: true,
	},
};

export default nextConfig;
