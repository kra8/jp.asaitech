import { expect, test, type Page } from '@playwright/test';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) <= 900;

test.describe('トップページ', () => {
  test('主要な見出しとセクションが表示され、コンソールエラーがない', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await expect(page).toHaveTitle(/AsaiTech/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Webサイト制作とシステム開発。',
    );
    for (const name of ['Service', 'Works', 'About', 'Contact']) {
      await expect(page.getByRole('heading', { level: 2, name: new RegExp(name) })).toBeAttached();
    }
    expect(errors).toEqual([]);
  });

  test('ナビゲーションから各セクションへ移動できる', async ({ page }) => {
    test.skip(isMobile(page), 'PC のヘッダーナビゲーション');
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'メイン' });

    for (const [label, id] of [
      ['制作実績', 'works'],
      ['サービス', 'service'],
      ['プロフィール', 'about'],
      ['お問い合わせ', 'contact'],
    ] as const) {
      await nav.getByRole('link', { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });

  test('スクロールするとヘッダーの背景が白くなる', async ({ page }) => {
    await page.goto('/');
    const header = page.locator('[data-header]');
    await expect(header).not.toHaveClass(/is-solid/);
    await page.locator('#works').scrollIntoViewIfNeeded();
    await expect(header).toHaveClass(/is-solid/);
  });

  test('スマホのメニューを開閉し、リンクで移動できる', async ({ page }) => {
    test.skip(!isMobile(page), 'スマホのメニュー');
    await page.goto('/');
    const button = page.locator('button[aria-controls="global-nav"]');
    const nav = page.getByRole('navigation', { name: 'メイン' });

    await expect(nav).toBeHidden();
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(nav).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(nav).toBeHidden();
    await expect(button).toBeFocused();

    await button.click();
    await nav.getByRole('link', { name: 'プロフィール' }).click();
    await expect(nav).toBeHidden();
    await expect(button).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#about')).toBeInViewport();
  });

  test('メールと外部サイトへのリンクが正しい', async ({ page }) => {
    await page.goto('/');
    const contact = page.locator('#contact');
    await expect(contact.getByRole('link', { name: 'koki@asai.email' })).toHaveAttribute(
      'href',
      'mailto:koki@asai.email',
    );
    const compose = contact.getByRole('link', { name: /メールを作成する/ });
    await expect(compose).toHaveAttribute('href', /^mailto:koki@asai\.email\?subject=.+&body=.+/);
    const href = (await compose.getAttribute('href')) ?? '';
    expect(decodeURIComponent(href)).toContain('お問い合わせ（AsaiTech）');

    for (const url of [
      'https://github.com/kra8',
      'https://zenn.dev/kra8',
      'https://mirucoma.jp/',
      'https://topcrete.jp/',
    ]) {
      await expect(page.locator(`a[href="${url}"]`)).toHaveCount(1);
    }
  });

  test('横スクロールが発生しない', async ({ page }) => {
    test.skip(isMobile(page), '画面幅を変えて確認するため PC の設定で 1 回だけ行う');
    for (const width of [320, 375, 768, 1024, 1280, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
    }
  });

  test('ヒーロー写真は画面幅に合った 1 枚だけを読み込む', async ({ page }) => {
    const heroRequests: string[] = [];
    page.on('request', (request) => {
      if (/hero-(pc|sp)/.test(request.url())) heroRequests.push(request.url());
    });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    expect(heroRequests).toHaveLength(1);
    expect(heroRequests[0]).toContain(isMobile(page) ? 'hero-sp' : 'hero-pc');
  });
});

test.describe('JavaScript が無効なとき', () => {
  test.use({ javaScriptEnabled: false });

  test('主要なコンテンツが表示される', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // 表示アニメーションで透明のまま残っている要素がないこと
    const hidden = await page.evaluate(
      () =>
        [...document.querySelectorAll('h2, h3, p, img')].filter((el) => {
          for (let node: Element | null = el; node; node = node.parentElement) {
            if (getComputedStyle(node).opacity === '0') return true;
          }
          return false;
        }).length,
    );
    expect(hidden).toBe(0);
  });
});

test.describe('SEO', () => {
  test('canonical・OGP・構造化データ', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://asai.work/',
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://asai.work/og-image.jpg',
    );
    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(jsonLd ?? '{}');
    const business = data['@graph'].find(
      (node: { '@type': string }) => node['@type'] === 'ProfessionalService',
    );
    expect(business.address.addressLocality).toBe('木津川市');
  });

  test('robots.txt と sitemap.xml', async ({ request }) => {
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Sitemap: https://asai.work/sitemap.xml');
    const sitemap = await (await request.get('/sitemap.xml')).text();
    expect(sitemap).toContain('<loc>https://asai.work/</loc>');
  });
});
