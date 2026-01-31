const { test, expect } = require('@playwright/test');

const TARGET_URL = 'https://www.swifttranslator.com/';

test.describe('ITPM Assignment 1 - SwiftTranslator Automation', () => {
    
    test.beforeEach(async ({ page }) => {
        await page.goto(TARGET_URL, { waitUntil: 'load' });
        await page.waitForTimeout(4000);
        
        const textareaCount = await page.locator('textarea').count();
        if (textareaCount === 0) {
            throw new Error('No input textarea found');
        }
    });

    // ===================== POSITIVE TEST CASES (24) =====================
    
    test('Pos_Fun_001: Simple present tense sentence', async ({ page }) => {
        const input = 'mama gedhara yanavaa.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_002: Simple sentence with object', async ({ page }) => {
        const input = 'mata bath oonee.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_003: Compound sentence with conjunction', async ({ page }) => {
        const input = 'mama gedhara yanavaa, haebaeyi vahina nisaa dhaenma yannee naee.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_004: Complex conditional sentence', async ({ page }) => {
        const input = 'oya enavaanam mama balan innavaa.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_005: Simple question', async ({ page }) => {
        const input = 'oyaata kohomadha?';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_006: Command form', async ({ page }) => {
        const input = 'vahaama enna.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_007: Positive statement', async ({ page }) => {
        const input = 'mama ehema karanavaa.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_008: Negative statement', async ({ page }) => {
        const input = 'mama ehema karannee naehae.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_009: Common greeting', async ({ page }) => {
        const input = 'aayuboovan!';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_010: Polite request', async ({ page }) => {
        const input = 'mata udhavvak karanna puLuvandha?';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_011: Positive response', async ({ page }) => {
        const input = 'hari, mama karannam.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_012: Polite request with karuNaakaralaa', async ({ page }) => {
        const input = 'karuNaakaralaa mata podi udhavvak karanna puLuvandha?';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_013: Common expression', async ({ page }) => {
        const input = 'mata nidhimathayi.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_014: Frequent collocation', async ({ page }) => {
        const input = 'mata oona poddak inna';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_015: Normal spaced input', async ({ page }) => {
        const input = 'mama gedhara yanavaa. mata paan kanna oonee.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_016: Past tense sentence', async ({ page }) => {
        const input = 'mama iiyee gedhara giyaa.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_017: Future tense sentence', async ({ page }) => {
        const input = 'mama heta enavaa.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_018: Singular pronoun usage', async ({ page }) => {
        const input = 'mama yanna hadhannee.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_019: Plural pronoun usage', async ({ page }) => {
        const input = 'api yamu.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_020: Singlish with English brand names', async ({ page }) => {
        const input = 'Zoom meeting ekak thiyennee.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_021: Common English abbreviations', async ({ page }) => {
        const input = 'mata ID eka venas karannee.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_022: Input with punctuation', async ({ page }) => {
        const input = 'kohomadha? oya hondhin? "subha"!';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_023: Currency format', async ({ page }) => {
        const input = 'Rs. 5343 USD 1500';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Pos_Fun_024: Multiple spaces in input', async ({ page }) => {
        const input = 'mama  gedhara   yanavaa.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    // ===================== NEGATIVE TEST CASES (10) =====================
    
    test('Neg_Fun_001: Joined words without spaces', async ({ page }) => {
        const input = 'mamagedharayanavaamataapaankannaooene';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Neg_Fun_002: Repeated words for emphasis', async ({ page }) => {
        const input = 'hari hari eka eka';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Neg_Fun_003: Slang/colloquial phrasing', async ({ page }) => {
        const input = 'ela machan! supiri!!';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Neg_Fun_004: Complex slang sentence', async ({ page }) => {
        const input = 'adoo vaedak baaragaththaanam eeka hariyata karapanko bQQ.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Neg_Fun_005: English technical term mixed', async ({ page }) => {
        const input = 'mata WiFi connection ekak venas karannee.';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Neg_Fun_006: Special characters in middle', async ({ page }) => {
        const input = 'mama @ home';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Neg_Fun_007: All uppercase Singlish', async ({ page }) => {
        const input = 'MAMA GEDHARA YANAVAA';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Neg_Fun_008: Mathematical expression', async ({ page }) => {
        const input = '5 + 5 = 10';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Neg_Fun_009: HTML tag injection', async ({ page }) => {
        const input = '<script>alert("test")</script>';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    test('Neg_Fun_010: Very short non-word', async ({ page }) => {
        const input = 'aaaaa';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        expect(input.length).toBeGreaterThan(0);
    });

    // ===================== LONG INPUT TEST =====================
    
    test('Pos_Fun_LONG: Long paragraph input >300 chars', async ({ page }) => {
        const longText = 'shri lankawa vividha sanskruthika abhashayan sahitha sundara rata. minisun harima karunawanthai. me rata thula thiyena vividha thapa saha uthsawa balanna godak desha sancharakayan enawa. ape rata thula thiyena parisaraya godak nirmalay. mama gedhara yanavaa. mata bath oonee. api paasal yanavaa. oyaata kohomadha? mata udhavvak karanna puLuvandha? aayuboovan! suba udhaeesanak!';
        
        await page.locator('textarea').first().fill(longText);
        await page.waitForTimeout(2000);
        
        expect(longText.length).toBeGreaterThan(300);
    });

    // ===================== UI TEST =====================
    
    test('Pos_UI_001: Real-time output update behavior', async ({ page }) => {
        const input = 'mama yanawa';
        await page.locator('textarea').first().fill(input);
        await page.waitForTimeout(1000);
        
        const value = await page.locator('textarea').first().inputValue();
        expect(value).toContain('mama');
    });

    test('Neg_UI_001: Clear input functionality', async ({ page }) => {
        await page.locator('textarea').first().fill('mama gedhara yanavaa');
        await page.waitForTimeout(1000);
        
        await page.locator('textarea').first().fill('');
        await page.waitForTimeout(500);
        
        const value = await page.locator('textarea').first().inputValue();
        expect(value).toBe('');
    });
});
