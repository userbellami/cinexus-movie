const tmdb = require('../services/tmdbService');
const prisma = require('../config/db');

exports.getAll = async (req, res, next) => {
  try {
    const { search, page } = req.query;
    let data;
    if (search) {
      data = await tmdb.searchMovies(search, page);
    } else {
      data = await tmdb.getPopularMovies(page);
    }
    res.json(data);
  } catch (error) { next(error); }
};

exports.getOne = async (req, res, next) => {
  try {
    const movie = await tmdb.getMovieDetails(req.params.id);
    // Use a try-catch here in case the DB isn't migrated yet
    let localReviews = [];
    try {
      localReviews = await prisma.review.findMany({ 
        where: { movieId: parseInt(req.params.id) }, 
        include: { user: { select: { email: true } } } 
      });
    } catch (dbErr) {
      console.log("DB not ready for reviews yet.");
    }
    res.json({ ...movie, localReviews });
  } catch (error) { next(error); }
};

exports.create = async (req, res, next) => { res.status(403).json({ error: 'Movies are managed by TMDB. Use POST /reviews to add a review.' }); };
exports.update = async (req, res, next) => { res.status(403).json({ error: 'Movies are managed by TMDB.' }); };
exports.remove = async (req, res, next) => { res.status(403).json({ error: 'Movies are managed by TMDB.' }); };
