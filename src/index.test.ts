import { Pattern, generate, PatternOptions } from 'geopattern';
import { GeoPattern, useGeoPattern } from './index';

jest.mock('geopattern', () => ({
  generate: jest.fn()
}));

afterEach(() => {
  jest.clearAllMocks();
});

describe('useGeoPattern', () => {
  const cache = new Map<string, Pattern>();

  afterEach(() => {
    cache.clear();
  });

  it('calls GeoPattern generate(...args)', () => {
    const testKey = 'test';
    const options: PatternOptions = {};

    useGeoPattern(testKey, options);
    expect(generate).toHaveBeenCalledWith(testKey, options);
  });

  it('caches interally by default', () => {
    const testKey = 'internalTest';

    const firstPattern = useGeoPattern(testKey);
    const secondPattern = useGeoPattern(testKey);

    expect(firstPattern).toBe(secondPattern);
    expect(generate).toHaveBeenCalledTimes(1);
  });

  it('caches separately for different options', () => {
    const testKey = 'optionsTest';

    useGeoPattern(testKey, undefined, cache);
    useGeoPattern(testKey, { color: '#ff0000' }, cache);
    useGeoPattern(testKey, { color: '#00ff00' }, cache);
    expect(generate).toHaveBeenCalledTimes(3);

    // equal options hit the cache even if the object identity differs
    useGeoPattern(testKey, { color: '#ff0000' }, cache);
    expect(generate).toHaveBeenCalledTimes(3);
  });

  it('caches externally if Map is provided', () => {
    const key = 'key';
    const value: Pattern = {
      color: '',
      toBase64: jest.fn(),
      toDataUri: jest.fn(),
      toDataUrl: jest.fn(),
      toSvg: jest.fn()
    };

    cache.set(key, value);
    useGeoPattern(key, undefined, cache);
    expect(generate).not.toHaveBeenCalled();
  });
});

describe('GeoPattern', () => {
  const dataUrl = 'url("data:image/svg+xml;base64,dGVzdA==")';

  beforeEach(() => {
    jest.mocked(generate).mockReturnValue({
      color: '',
      toBase64: jest.fn(),
      toDataUri: jest.fn(),
      toDataUrl: jest.fn(() => dataUrl),
      toSvg: jest.fn()
    });
  });

  afterEach(() => {
    jest.mocked(generate).mockReset();
  });

  it('renders a div with the pattern as its background by default', () => {
    const element = GeoPattern({ value: 'default' });

    expect(element.type).toBe('div');
    expect(element.props.style).toEqual({ backgroundImage: dataUrl });
  });

  it('renders the element type passed via as', () => {
    const Custom = () => null;

    expect(GeoPattern({ as: 'section', value: 'tag' }).type).toBe('section');
    expect(GeoPattern({ as: Custom, value: 'component' }).type).toBe(Custom);
  });

  it('generates the pattern from value and options', () => {
    const options: PatternOptions = { color: '#ff0000' };

    GeoPattern({ value: 'options', options });
    expect(generate).toHaveBeenCalledTimes(1);
    expect(generate).toHaveBeenCalledWith('options', options);
  });

  it('forwards children and other props, but not its own', () => {
    const { props } = GeoPattern({
      as: 'section',
      value: 'props',
      options: {},
      id: 'test-id',
      className: 'test-class',
      children: 'content'
    });

    expect(props).toEqual({
      id: 'test-id',
      className: 'test-class',
      children: 'content',
      style: { backgroundImage: dataUrl }
    });
  });

  it('merges style, with the pattern overriding backgroundImage', () => {
    const { props } = GeoPattern({
      value: 'style',
      style: { color: 'red', backgroundImage: 'none' }
    });

    expect(props.style).toEqual({ color: 'red', backgroundImage: dataUrl });
  });
});
