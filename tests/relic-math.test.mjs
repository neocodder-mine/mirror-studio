import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cap, statValue } from '../src/domain/relic-math.ts';
import { relicArticles } from '../src/data/wiki/reliquified-goety.js';

const relics = relicArticles.filter(article => article.progression);

test('nine relics have documented progression', () => {
    assert.equal(relics.length, 9);
});

test('all relic rank caps reach level 35', () => {
    for (const { progression } of relics) {
        assert.equal(cap(progression, progression.maxRank), 35);
    }
});

test('all stat curves preserve initial and perfect final values', () => {
    for (const { progression } of relics) {
        const max = cap(progression, progression.maxRank);
        for (const ability of progression.abilities) {
            for (const stat of ability.stats) {
                assert.equal(statValue(stat, 0, 0, max), Math.round(stat.first));
                assert.equal(statValue(stat, 0, 10, max), Math.round(stat.best));
                assert.equal(statValue(stat, max, 10, max), Math.round(stat.target));
            }
        }
    }
});
