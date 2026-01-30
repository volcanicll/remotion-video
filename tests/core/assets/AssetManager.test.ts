import { AssetManager } from '../../../src/core/assets/AssetManager';

describe('AssetManager', () => {
  let manager: AssetManager;

  beforeEach(() => {
    manager = new AssetManager();
  });

  test('adds asset to registry', async () => {
    const mockFile = new File([], 'test.jpg', { type: 'image/jpeg' });

    const asset = await manager.addAsset(mockFile, 'image');

    expect(asset).toBeDefined();
    expect(asset.name).toBe('test.jpg');
    expect(asset.type).toBe('image');
    expect(manager.getAssets()).toHaveLength(1);
  });

  test('retrieves asset by ID', async () => {
    const mockFile = new File([], 'test.jpg', { type: 'image/jpeg' });
    const asset = await manager.addAsset(mockFile, 'image');

    const retrieved = manager.getAssetById(asset.id);

    expect(retrieved).toEqual(asset);
  });

  test('removes asset from registry', async () => {
    const mockFile = new File([], 'test.jpg', { type: 'image/jpeg' });
    const asset = await manager.addAsset(mockFile, 'image');

    manager.removeAsset(asset.id);

    expect(manager.getAssets()).toHaveLength(0);
    expect(manager.getAssetById(asset.id)).toBeUndefined();
  });

  test('filters assets by type', async () => {
    const imageFile = new File([], 'test.jpg', { type: 'image/jpeg' });
    const audioFile = new File([], 'test.mp3', { type: 'audio/mpeg' });

    await manager.addAsset(imageFile, 'image');
    await manager.addAsset(audioFile, 'audio');

    const images = manager.getAssetsByType('image');
    expect(images).toHaveLength(1);
    expect(images[0].type).toBe('image');

    const audio = manager.getAssetsByType('audio');
    expect(audio).toHaveLength(1);
    expect(audio[0].type).toBe('audio');
  });

  test('searches assets by name', async () => {
    await manager.addAsset(new File([], 'product-hero.jpg', { type: 'image/jpeg' }), 'image');
    await manager.addAsset(new File([], 'product-side.jpg', { type: 'image/jpeg' }), 'image');
    await manager.addAsset(new File([], 'logo.png', { type: 'image/png' }), 'image');

    const results = manager.search('product');
    expect(results).toHaveLength(2);
    expect(results.every(asset => asset.name.includes('product'))).toBe(true);
  });

  test('adds tag to asset', async () => {
    const asset = await manager.addAsset(new File([], 'test.jpg', { type: 'image/jpeg' }), 'image');

    manager.addTag(asset.id, 'hero-image');
    manager.addTag(asset.id, 'banner');

    const updatedAsset = manager.getAssetById(asset.id);
    expect(updatedAsset?.tags).toEqual(['hero-image', 'banner']);
  });

  test('prevents duplicate tags', async () => {
    const asset = await manager.addAsset(new File([], 'test.jpg', { type: 'image/jpeg' }), 'image');

    manager.addTag(asset.id, 'tag1');
    manager.addTag(asset.id, 'tag1'); // Duplicate

    const updatedAsset = manager.getAssetById(asset.id);
    expect(updatedAsset?.tags).toEqual(['tag1']); // Should not duplicate
  });

  test('search by tags', async () => {
    const asset1 = await manager.addAsset(new File([], 'hero.jpg', { type: 'image/jpeg' }), 'image');
    const asset2 = await manager.addAsset(new File([], 'logo.png', { type: 'image/png' }), 'image');

    manager.addTag(asset1.id, 'featured');
    manager.addTag(asset2.id, 'header');

    const heroResults = manager.search('hero');
    expect(heroResults).toHaveLength(1);
    expect(heroResults[0].name).toBe('hero.jpg');

    const featuredResults = manager.search('featured');
    expect(featuredResults).toHaveLength(1);
    expect(featuredResults[0].id).toBe(asset1.id);
  });
});