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
type CatalogMetadata = Omit<Catalog, 'icons' | 'source'> & {
  source?: { id: string };
};
export type CompactCatalog = {
  metadata: CatalogMetadata;
  iconFields: readonly string[];
  iconRows: readonly (readonly unknown[])[];
};
type StoredIcon = Omit<CatalogIcon, 'width' | 'height' | 'file'> & {
  sourceUrl?: string;
};

// Icon rows store values in `iconFields` order; null marks an absent optional field.
// Plain JSON compresses well over HTTP and needs no decompressor in the page.
export function decodeCatalog(compact: CompactCatalog): Catalog {
  const { metadata, iconFields, iconRows } = compact;
  return {
    ...metadata,
    source: { id: metadata.source?.id ?? '' },
    icons: iconRows.map((row) => {
      // oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion -- Trusted generated rows: the icon build validates every record, and fixtures omit fields this decoder must not invent.
      const { sourceUrl: _sourceUrl, ...icon } = Object.fromEntries(
        iconFields.flatMap((field, index) =>
          row[index] === null ? [] : [[field, row[index]]],
        ),
      ) as StoredIcon;
      return {
        ...icon,
        width: 16,
        height: 16,
        file: `icons/${icon.filename}`,
      };
    }),
  };
}
