import { describe, expect, it } from 'vitest';
import { createElement, createEmptyProject } from '../model/network';
describe('network domain model', () => {
 it('creates an empty project', () => { const project = createEmptyProject(); expect(project.elements).toHaveLength(0); expect(project.segments).toHaveLength(0); });
 it('creates typed elements', () => { expect(createElement('support', 10, 20, 3).label).toBe('П3'); expect(createElement('consumer', 10, 20, 2).powerKw).toBe(5); expect(createElement('transformer', 10, 20, 1).label).toBe('ТП'); });
});