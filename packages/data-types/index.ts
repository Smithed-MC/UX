import { Static, Type } from "@sinclair/typebox"
import { Format } from "@sinclair/typebox/format"
import { coerce } from "semver"

export interface PackEntry {
	added: number
	downloads: { [key: string]: number }
	updated: number
	owner: string
}

Format.Set("semver", (v) => coerce(v) != null)
console.log(Format.Has("semver"))

export const supportedMinecraftVersions = [
	"26.4.1",
	"26.4.1-rc-4",
	"26.4.1-rc-3",
	"26.4.1-rc-2",
	"26.4.1-rc-1",
	"26.4",
	"26.4-rc-2",
	"26.4-rc-1",
	"26.4-pre-3",
	"26.4-pre-2",
	"26.4-pre-1",
	"26.4-snapshot-10",
	"26.4-snapshot-9",
	"26.4-snapshot-8",
	"26.4-snapshot-7",
	"26.4-snapshot-6",
	"26.4-snapshot-5",
	"26.4-snapshot-4",
	"26.4-snapshot-3",
	"26.4-snapshot-2",
	"26.4-snapshot-1",
	"26.3",
	"26.3-rc-3",
	"26.3-rc-2",
	"26.3-rc-1",
	"26.3-pre-3",
	"26.3-pre-2",
	"26.3-pre-1",
	"26.3-snapshot-10",
	"26.3-snapshot-9",
	"26.3-snapshot-8",
	"26.3-snapshot-7",
	"26.3-snapshot-6",
	"26.3-snapshot-5",
	"26.3-snapshot-4",
	"26.3-snapshot-3",
	"26.3-snapshot-2",
	"26.3-snapshot-1",
	"26.2",
	"26.2-rc2",
	"26.2-rc1",
	"26.2-pre6",
	"26.2-pre5",
	"26.2-pre4",
	"26.2-pre3",
	"26.2-pre2",
	"26.2-pre1",
	"26.2-snapshot8",
	"26.2-snapshot7",
	"26.2-snapshot6",
	"26.2-snapshot5",
	"26.2-snapshot4",
	"26.2-snapshot3",
	"26.2-snapshot2",
	"26.2-snapshot1",
	"26.1.2",
	"26.1.1",
	"26.1.1-rc1",
	"26.1",
	"26.1-rc3",
	"26.1-rc2",
	"26.1-rc1",
	"26.1-pre3",
	"26.1-pre2",
	"26.1-pre1",
	"26.1-snapshot11",
	"26.1-snapshot10",
	"26.1-snapshot9",
	"26.1-snapshot8",
	"26.1-snapshot7",
	"26.1-snapshot6",
	"26.1-snapshot5",
	"26.1-snapshot4",
	"26.1-snapshot3",
	"26.1-snapshot2",
	"26.1-snapshot1",
	"1.21.11",
	"1.21.11-rc3",
	"1.21.11-rc2",
	"1.21.11-rc1",
	"1.21.11-pre4",
	"1.21.11-pre3",
	"1.21.11-pre2",
	"1.21.11-pre1",
	"1.21.11-25w46a",
	"1.21.11-25w45a",
	"1.21.11-25w44a",
	"1.21.11-25w43a",
	"1.21.11-25w42a",
	"1.21.11-25w41a",
	"1.21.10",
	"1.21.10-rc1",
	"1.21.9",
	"1.21.9-rc1",
	"1.21.9-pre4",
	"1.21.9-pre3",
	"1.21.9-pre2",
	"1.21.9-pre1",
	"1.21.9-25w37a",
	"1.21.9-25w36b",
	"1.21.9-25w36a",
	"1.21.9-25w35a",
	"1.21.9-25w34b",
	"1.21.9-25w34a",
	"1.21.9-25w33a",
	"1.21.9-25w32a",
	"1.21.9-25w31a",
	"1.21.8",
	"1.21.8-rc-1",
	"1.21.7",
	"1.21.7-rc-2",
	"1.21.7-rc-1",
	"1.21.6",
	"1.21.6-rc-1",
	"1.21.6-pre-4",
	"1.21.6-pre-3",
	"1.21.6-pre-2",
	"1.21.6-pre-1",
	"1.21.6-25w21a",
	"1.21.6-25w20a",
	"1.21.6-25w19a",
	"1.21.6-25w18a",
	"1.21.6-25w17a",
	"1.21.6-25w16a",
	"1.21.6-25w15a",
	"1.21.5",
	"1.21.5-rc-2",
	"1.21.5-rc-1",
	"1.21.5-pre-3",
	"1.21.5-pre-2",
	"1.21.5-pre-1",
	"1.21.5-25w10a",
	"1.21.5-25w09b",
	"1.21.5-25w09a",
	"1.21.5-25w08a",
	"1.21.5-25w07a",
	"1.21.5-25w06a",
	"1.21.5-25w05a",
	"1.21.5-25w04a",
	"1.21.5-25w03a",
	"1.21.5-25w02a",
	"1.21.4",
	"1.21.4-rc3",
	"1.21.4-rc2",
	"1.21.4-rc1",
	"1.21.4-pre3",
	"1.21.4-pre2",
	"1.21.4-pre1",
	"1.21.4-24w46a",
	"1.21.4-24w45a",
	"1.21.4-24w44a",
	"1.21.3",
	"1.21.2",
	"1.21.2-rc2",
	"1.21.2-rc1",
	"1.21.2-pre5",
	"1.21.2-pre4",
	"1.21.2-pre3",
	"1.21.2-pre2",
	"1.21.2-pre1",
	"1.21.2-24w40a",
	"1.21.2-24w39a",
	"1.21.2-24w38a",
	"1.21.2-24w37a",
	"1.21.2-24w36a",
	"1.21.2-24w35a",
	"1.21.2-24w34a",
	"1.21.2-24w33a",
	"1.21.1",
	"1.21",
	"1.21-rc1",
	"1.21-pre4",
	"1.21-pre3",
	"1.21-pre2",
	"1.21-pre1",
	"1.21-24w21a",
	"1.21-24w20a",
	"1.21-24w19b",
	"1.21-24w19a",
	"1.21-24w18a",
	"1.20.6",
	"1.20.5",
	"1.20.5-rc3",
	"1.20.5-rc2",
	"1.20.5-rc1",
	"1.20.5-pre4",
	"1.20.5-pre3",
	"1.20.5-pre2",
	"1.20.5-pre1",
	"1.20.5-24w14a",
	"1.20.5-24w13a",
	"1.20.5-24w12a",
	"1.20.5-24w10a",
	"1.20.5-24w09a",
	"1.20.5-23w51b",
	"1.20.4",
	"1.20.4-rc1",
	"1.20.3",
	"1.20.3-rc1",
	"1.20.3-pre4",
	"1.20.2",
	"1.20.1",
	"1.20",
	"1.19.4",
	"1.19",
	"1.18.2",
	"1.18.1",
	"1.18",
	"1.17.1",
	"1.17",
]

export const fullMinecraftVersions = supportedMinecraftVersions.filter(
	(v) => !v.includes("-")
)

export const latestMinecraftVersion = "26.4.1"

export const MinecraftVersionSchema = Type.Union(
	supportedMinecraftVersions.map((v) => Type.Literal(v))
)

export const VisibilitySchema = Type.Union([
	Type.Literal("public"),
	Type.Literal("unlisted"),
	Type.Literal("private"),
])

const sharedCategories = [
	"Extensive",
	"Lightweight",
	"QoL",
	"Vanilla+",
	"Tech",
	"Magic",
	"Exploration",
	"World Overhaul",
]

export const packCategories = [
	...sharedCategories,
	"Library",
	"No Resource Pack",
]

export const bundleCategories = [
	...sharedCategories,
	"Quest Driven",
	"Multiplayer Focus",
]

export const PackReferenceSchema = Type.Object({
	id: Type.String(),
	version: Type.String(),
})

export const PackCategorySchema = Type.Union(
	packCategories.map((c) => Type.Literal(c))
)

export const BundleCategorySchema = Type.Union(
	bundleCategories.map((c) => Type.Literal(c))
)

export const PackDownloadOptionsSchema = Type.Partial(
	Type.Object({
		datapack: Type.String(),
		resourcepack: Type.String(),
	}),
	{ minProperties: 1 }
)

export const CommonVersionSchema = Type.Object({
	name: Type.String({ minLength: 1 }),
	supports: Type.Array(MinecraftVersionSchema, { minItems: 1 }),
})

export const PackVersionSchema = Type.Object({
	downloads: PackDownloadOptionsSchema,
	dependencies: Type.Array(PackReferenceSchema),
	...CommonVersionSchema.properties,
})

export const BundleVersionSchema = Type.Object({
	patches: Type.Array(PackDownloadOptionsSchema),
	packs: Type.Array(PackReferenceSchema),
	...CommonVersionSchema.properties,
})

export const ImageSchema = Type.Union([
	Type.Object({
		type: Type.Literal("bucket"),
		uid: Type.String(),
		content: Type.Optional(Type.String()),
	}),
	Type.Object({
		type: Type.Literal("file"),
		uid: Type.String(),
		content: Type.Optional(Type.String()),
	}),
	Type.String(),
])

export const DisplaySchema = Type.Object({
	name: Type.String({ minLength: 3 }),
	description: Type.String({ minLength: 3 }),
	icon: Type.String(),
	hidden: Type.Boolean({ default: false }),
	webPage: Type.Optional(Type.String()),
	urls: Type.Optional(
		Type.Object({
			discord: Type.Optional(Type.String()),
			source: Type.Optional(Type.String()),
			homepage: Type.Optional(Type.String()),
		})
	),
	gallery: Type.Optional(Type.Array(ImageSchema)),
})

export const PackDataSchema = Type.Object({
	id: Type.String({ minLength: 3 }),
	display: DisplaySchema,
	versions: Type.Array(PackVersionSchema, { minItems: 1 }),
	categories: Type.Array(PackCategorySchema),
})

export const PackStatsSchema = Type.Object({
	updated: Type.Optional(Type.Number()),
	added: Type.Number(),
	score: Type.Number(),
	downloads: Type.Object({
		total: Type.Number(),
		today: Type.Number(),
	}),
})

export const MetaDataSchema = Type.Object({
	docId: Type.String(),
	rawId: Type.String(),
	stats: PackStatsSchema,
	owner: Type.String(),
	contributors: Type.Array(Type.String(), { default: [] }),
})

export const BundleSchema_v1 = Type.Object({
	schemaVersion: Type.Null(),
	owner: Type.String(),
	name: Type.String(),
	version: MinecraftVersionSchema,
	packs: Type.Array(PackReferenceSchema),
	public: Type.Boolean(),
	uid: Type.Optional(Type.String()),
})

export const BundleSchema_v2 = Type.Object({
	schemaVersion: Type.Literal("v2"),
	id: Type.String({ minLength: 3 }),
	uid: Type.Optional(Type.String()),
	owner: Type.String(),
	display: Type.Omit(DisplaySchema, ["gallery", "hidden"]),
	visibility: VisibilitySchema,
	versions: Type.Array(BundleVersionSchema, { minItems: 1 }),
	categories: Type.Array(BundleCategorySchema),
})
export const BundleSchema = Type.Union([BundleSchema_v1, BundleSchema_v2])

/**
 * This function takes in a v1 or v2 bundle and returns a v2 bundle.
 * If the input is a v1, it will be updated as best as possible
 * @param bundle
 * @returns
 */
export function BundleUpdater(bundle: PackBundle): PackBundle_v2 {
	if (bundle.schemaVersion == "v2") return bundle

	return {
		schemaVersion: "v2",
		owner: bundle.owner,
		id: bundle.uid ?? "",
		uid: bundle.uid,
		display: {
			name: bundle.name,
			description: "A new bundle",
			icon: "",
		},
		visibility: bundle.public ? "public" : "private",
		versions: [
			{
				name: "0.0.1",
				patches: [],
				supports: [bundle.version],
				packs: bundle.packs,
			},
		],
		categories: [],
	}
}

export const UserDataSchema = Type.Object({
	displayName: Type.String(),
	cleanName: Type.String(),
	creationTime: Type.Number(),
	uid: Type.String(),
	pfp: Type.Optional(ImageSchema),
	banner: Type.Optional(ImageSchema),
	biography: Type.Optional(Type.String({ maxLength: 2000 })),
	role: Type.Readonly(
		Type.Union([Type.Literal("member"), Type.Literal("admin")])
	),
})

export enum SortOptions {
	Trending = "trending",
	Downloads = "downloads",
	Alphabetically = "alphabetically",
	Newest = "newest",
}
export const SortSchema = Type.Enum(SortOptions, {
	default: SortOptions.Downloads,
})

export const ArticleSchema = Type.Object({
	title: Type.String(),
	category: Type.Union([
		Type.Literal("general"),
		Type.Literal("council"),
		Type.Literal("showcase"),
	]),
	banner: Type.String(),
	content: Type.String(),
	publisher: Type.String(),
	datePublished: Type.Number(),
	state: Type.Union([
		Type.Literal("not-created"),
		Type.Literal("unpublished"),
		Type.Literal("published"),
	]),
})

export enum PermissionScope {
	READ_PACKS,
	WRITE_PACKS,
	CREATE_PACKS,
	DELETE_PACKS,
	READ_BUNDLES,
	WRITE_BUNDLES,
	CREATE_BUNDLES,
	DELETE_BUNDLES,
	READ_USER,
	WRITE_USER,
}

export const PermissionScopeSchema = Type.Enum(PermissionScope)

export const PATokenSchema = Type.Object({
	owner: Type.String(),
	createdAt: Type.Number(),
	expiration: Type.Number(),
	scopes: Type.Array(PermissionScopeSchema, {
		default: [],
		uniqueItems: true,
	}),
	tokenUid: Type.String(),
	name: Type.String(),
})

export const ReviewStateSchema = Type.Union(
	["verified", "pending", "unsubmitted", "rejected"].map((l) =>
		Type.Literal(l)
	)
)

export const ModrinthLinkSchema = Type.Object({
	linkedProject: Type.String(),
	linkOwner: Type.Union(["smithed", "modrinth"].map((l) => Type.Literal(l))),
})

export const FirebasePackDocumentSchema = Type.Object({
	contributors: Type.Array(Type.String()),
	data: PackDataSchema,
	id: Type.String(),
	owner: Type.String(),
	state: ReviewStateSchema,
	stats: PackStatsSchema,
	modrinth: Type.Optional(ModrinthLinkSchema),
})

export type CommonVersion = Static<typeof CommonVersionSchema>

export type Article = Static<typeof ArticleSchema>
export type PackMetaData = Static<typeof MetaDataSchema>
export type MinecraftVersion = Static<typeof MinecraftVersionSchema>
export type PackDependency = Static<typeof PackReferenceSchema>
export type PackVersion = Static<typeof PackVersionSchema>
export type PackDownloadOptions = Static<typeof PackDownloadOptionsSchema>
export type PackData = Static<typeof PackDataSchema>

export type PackBundle_v1 = Static<typeof BundleSchema_v1>
export type PackBundle_v2 = Static<typeof BundleSchema_v2>
export type PackBundle = PackBundle_v1 | PackBundle_v2

export type BundleVersion = Static<typeof BundleVersionSchema>

export type PackReference = Static<typeof PackReferenceSchema>
export type Image = Static<typeof ImageSchema>

export type UserData = Static<typeof UserDataSchema>

export type PAToken = Static<typeof PATokenSchema>

export enum HTTPResponses {
	OK = 200,
	CREATED = 201,
	FOUND = 302,
	BAD_REQUEST = 400,
	UNAUTHORIZED = 401,
	FORBIDDEN = 403,
	NOT_FOUND = 404,
	CONFLICT = 409,
	SERVER_ERROR = 500,
}

export type ReviewState = Static<typeof ReviewStateSchema>

export type ModrinthLink = Static<typeof ModrinthLinkSchema>
export type FirebasePackDocument = Static<typeof FirebasePackDocumentSchema>
