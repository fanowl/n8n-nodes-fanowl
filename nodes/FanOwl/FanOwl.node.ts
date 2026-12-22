import {
	NodeApiError,
	NodeConnectionTypes,
	NodeOperationError,
	type IDataObject,
	type IExecuteFunctions,
	type INodeExecutionData,
	type INodeType,
	type INodeTypeDescription,
	type JsonObject,
} from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { adLibraryDescription } from './resources/adLibrary';
import { blueskyDescription } from './resources/bluesky';
import { brandDescription } from './resources/brand';
import { commentDescription } from './resources/comment';
import { creatorDescription } from './resources/creator';
import { facebookDescription } from './resources/facebook';
import { instagramDescription } from './resources/instagram';
import { linkedinDescription } from './resources/linkedin';
import { threadsDescription } from './resources/threads';
import { tiktokDescription } from './resources/tiktok';
import { xDescription } from './resources/x';
import { youtubeDescription } from './resources/youtube';
import { runOperation } from './shared/transport';

// Programmatic style (not declarative): lists follow a cursor whose name changes
// by endpoint and stop at the limit, so no page is paid for without being needed.

export class FanOwl implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'FanOwl',
		name: 'fanOwl',
		icon: { light: 'file:fanowl.svg', dark: 'file:fanowl.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Get public social media data: profiles, posts, comments, search, transcripts and ad libraries',
		defaults: {
			name: 'FanOwl',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'fanOwlApi', required: true }],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Account', value: 'account' },
					{ name: 'Ad Library', value: 'adLibrary' },
					{ name: 'Bluesky', value: 'bluesky' },
					{ name: 'Brand', value: 'brand' },
					{ name: 'Comment', value: 'comment' },
					{ name: 'Creator', value: 'creator' },
					{ name: 'Facebook', value: 'facebook' },
					{ name: 'Instagram', value: 'instagram' },
					{ name: 'LinkedIn', value: 'linkedin' },
					{ name: 'Threads (Meta)', value: 'threads' },
					{ name: 'TikTok', value: 'tiktok' },
					{ name: 'X (Twitter)', value: 'x' },
					{ name: 'YouTube', value: 'youtube' },
				],
				default: 'tiktok',
			},
			...accountDescription,
			...adLibraryDescription,
			...blueskyDescription,
			...brandDescription,
			...commentDescription,
			...creatorDescription,
			...facebookDescription,
			...instagramDescription,
			...linkedinDescription,
			...threadsDescription,
			...tiktokDescription,
			...xDescription,
			...youtubeDescription,
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const rows = await runOperation.call(this, i);
				returnData.push(
					...this.helpers.constructExecutionMetaData(this.helpers.returnJsonArray(rows), {
						itemData: { item: i },
					}),
				);
			} catch (error) {
				if (this.continueOnFail()) {
					const json: IDataObject = { error: (error as Error).message };
					returnData.push({ json, pairedItem: { item: i } });
					continue;
				}
				// Both constructors hand back an error that is already wrapped.
				if (error instanceof NodeApiError) {
					throw new NodeApiError(this.getNode(), error as unknown as JsonObject, { itemIndex: i });
				}
				throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
			}
		}

		return [returnData];
	}
}
