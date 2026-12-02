import type { SchemaTypeDefinition } from 'sanity'

import { documentTypes } from './documents'
import { objectTypes } from './objects'
import { sectionTypes } from './sections'

/** Studio schema registry for documents, page-builder sections and objects. */
export const schemaTypes: SchemaTypeDefinition[] = [...objectTypes, ...sectionTypes, ...documentTypes]
