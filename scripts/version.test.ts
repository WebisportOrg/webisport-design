// La version unique (récit 5, ADR 0007) : `pnpm release` aligne le paquet npm, le paquet Dart et le
// skill `design-system` sur une seule version, avant de régénérer, vérifier, commiter et taguer.
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { alignerVersion, versionsDuDepot } from './version.ts'

function depot(): string {
  const racine = mkdtempSync(join(tmpdir(), 'webisport-release-'))
  const ecrire = (chemin: string, contenu: string) => {
    mkdirSync(dirname(join(racine, chemin)), { recursive: true })
    writeFileSync(join(racine, chemin), contenu)
  }
  ecrire(
    'packages/design/package.json',
    '{\n  "name": "@webisport/design",\n  "version": "0.0.0"\n}\n',
  )
  ecrire(
    'packages/webisport_design/pubspec.yaml',
    '# Le paquet Dart.\nname: webisport_design\nversion: 0.0.0\npublish_to: none\n',
  )
  ecrire(
    'skills/design-system/SKILL.md',
    '---\nname: design-system\nversion: 0.0.0\n---\n\nInstaller `WebisportOrg/webisport-design#v0.0.0`.\n',
  )
  return racine
}

describe('la version unique du design system', () => {
  it('aligne le paquet npm, le paquet Dart et le skill sur la même version', () => {
    const racine = depot()
    alignerVersion(racine, '0.1.0')
    expect(versionsDuDepot(racine)).toEqual({
      npm: '0.1.0',
      dart: '0.1.0',
      skills: { 'design-system': '0.1.0' },
    })
    const skill = readFileSync(join(racine, 'skills/design-system/SKILL.md'), 'utf8')
    expect(skill).toContain('`WebisportOrg/webisport-design#v0.1.0`')
    const pubspec = readFileSync(join(racine, 'packages/webisport_design/pubspec.yaml'), 'utf8')
    expect(pubspec).toBe(
      '# Le paquet Dart.\nname: webisport_design\nversion: 0.1.0\npublish_to: none\n',
    )
  })

  it('refuse une version qui n’est pas x.y.z', () => {
    expect(() => alignerVersion(depot(), 'v0.1')).toThrow(/x\.y\.z/)
  })
})
