export type CatalogIcon = {
  id: string;
  name: string;
  baseName: string;
  originalName: string;
  componentName: string;
  filename: string;
  file: string;
  width: number;
  height: number;
  sha256: string;
  aliases: string[];
  notes?: string[];
  addedAt?: string;
  updatedAt?: string;
  variantSetId?: string;
  variantSetName?: string;
  variantProperties?: Record<string, string>;
  duplicate: boolean;
  variantCount: number;
};
export type Catalog = {
  name: string;
  version: string;
  source: { id: string };
  count: number;
  native16Count: number;
  duplicateGroups: Record<string, { id: string; file: string }[]>;
  duplicatePolicy: string;
  icons: CatalogIcon[];
};
export type CompactCatalog = {
  metadata: unknown;
  iconFields: readonly string[];
  iconRows: readonly (readonly unknown[])[];
};
type ArchivedIcon = Omit<CatalogIcon, 'width' | 'height' | 'file'> & {
  sourceUrl?: string;
};

// Icon rows store values in `iconFields` order; null marks an absent optional field.
// Plain JSON compresses well over HTTP and needs no decompressor in the page.
export function decodeCatalog(compact: CompactCatalog): Catalog {
  const { iconFields, iconRows } = compact;
  const metadata = compact.metadata as Omit<Catalog, 'icons'>;
  return {
    ...metadata,
    source: { id: metadata.source?.id ?? '' },
    icons: iconRows.map((row) => {
      const { sourceUrl: _sourceUrl, ...icon } = Object.fromEntries(
        iconFields.flatMap((field, index) =>
          row[index] === null ? [] : [[field, row[index]]],
        ),
      ) as ArchivedIcon;
      return {
        ...icon,
        width: 16,
        height: 16,
        file: `icons/${icon.filename}`,
      };
    }),
  } as unknown as Catalog;
}
