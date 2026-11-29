import TMDBProvider from '../src/providers/tmdbProvider.js';

describe('test fecth api dependency', () => {
  let provider = new TMDBProvider('api-key-test');

  beforeEach(() => {
    jest.restoreAllMocks();
    provider = new TMDBProvider('api-key-test');
  })

  test('fetch api is called', async () => {
    const movieData = {
      poster_path: '/poster.jpg',
      id: 123,
      original_language: 'en',
      title: 'pogiako123',
      overview: 'A test movie',
      release_date: '2024-01-01',
      vote_average: 7.5,
    };

    const fetchSpy = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue({
        results: [movieData],
      }),
    });

    await expect(provider.getMovie('pogiako123')).resolves.toEqual([
      {
        ...movieData,
        poster_path: 'https://image.tmdb.org/t/p/original//poster.jpg',
      },
    ]);
    expect(fetchSpy).toHaveBeenCalled();
  });

  test('throw error if fetch failed', async () => {
    const spy = jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: false,
      status: 400,
    })

    await expect(provider.getMovie('pogiako123')).rejects.toThrow();

    expect(spy).toHaveBeenCalled();
    ;
  })
})