import {
    TAG_ALIASES,
    TAG_GROUP_DEFINITIONS,
    getTagGroups,
    getTagSummary,
    normalizeTag,
    normalizeTags,
} from '@jerensl/content/tags'

export {
    TAG_ALIASES,
    TAG_GROUP_DEFINITIONS,
    getTagGroups,
    getTagSummary,
    normalizeTag,
    normalizeTags,
}

export type {
    ITagGroup,
    ITagGroupDefinition,
    ITagSummary,
} from '@jerensl/content/tags'

/**
 * Parses the `tags` URL query parameter. Supports both repeated parameters
 * (`?tags=go&tags=rust`) and comma separated values (`?tags=go,rust`).
 */
export function parseTagsParam(value: string | string[] | undefined): string[] {
    if (!value) return []

    const values = Array.isArray(value) ? value : [value]

    return normalizeTags(values.flatMap((tag) => tag.split(',')))
}
