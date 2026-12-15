import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cap, statValue } from '../src/domain/relic-math.ts';
import { relicArticles } from '../src/data/wiki/reliquified-goety.js';
import { christmasArticles } from '../src/data/wiki/reliquified-christmas.js';

const relics = relicArticles.filter(article => article.progression);

test('eleven Goety relics have documented progression', () => {
    assert.equal(relics.length, 11);
});

test('the Underwater Whip cooldown is rounded to a game tick', () => {
    const whip = relics.find(article => article.id === 'underwater_whip');
    const cooldown = whip.progression.abilities[0].stats[2];
    assert.equal(statValue(cooldown, 0, 10, 35), 1.5);
    assert.equal(statValue(cooldown, 10, 10, 35), 1.35);
    assert.equal(statValue(cooldown, 35, 10, 35), 1);
});

test('Christmas relics use the default rank caps and retain fractional stats', () => {
    assert.equal(christmasArticles.length, 8);
    for (const { progression } of christmasArticles) {
        assert.deepEqual(Array.from({ length: progression.maxRank + 1 }, (_, rank) => cap(progression, rank)),
            [10, 13, 17, 22, 28, 35]);
        for (const { stats } of progression.abilities) {
            for (const stat of stats) {
                assert.equal(statValue(stat, 0, 0, 35), stat.first);
                assert.equal(statValue(stat, 35, 10, 35), stat.target);
            }
        }
    }

    const [damage] = christmasArticles.find(article => article.id === 'snow_globe').progression.abilities[0].stats;
    assert.equal(statValue(damage, 20, 10, 35), 5.0311);
    assert.equal(statValue(damage, 35, 0, 35), 19.7);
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
                assert.equal(statValue(stat, 0, 0, max), stat.first);
                assert.equal(statValue(stat, 0, 10, max), stat.best);
                assert.equal(statValue(stat, max, 10, max), stat.target);
            }
        }
    }
});
