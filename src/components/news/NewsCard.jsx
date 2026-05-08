import { ExternalLink, Calendar, User, Building } from 'lucide-react';

const NewsCard = ({ article }) => {
  const imageUrl = article.image_url || article.image;
  const publishDate = article.pubDate ? new Date(article.pubDate).toLocaleDateString() : 'Unknown date';
  const author = Array.isArray(article.creator) ? article.creator.join(', ') : article.creator;

  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23e5e7eb" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%239ca3af" font-size="18"%3ENo Image%3C/text%3E%3C/svg%3E';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg dark:hover:shadow-lg/20 transition-all hover:scale-105 flex flex-col h-full">
      {/* Image */}
      <div className="h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-300 dark:bg-gray-600">
            <span className="text-gray-500 dark:text-gray-400">No Image</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Source and Date */}
        <div className="flex items-center gap-2 mb-2 text-xs text-gray-500 dark:text-gray-400">
          <Building className="w-3 h-3" />
          <span>{article.source_id || 'Unknown'}</span>
          <span>•</span>
          <Calendar className="w-3 h-3" />
          <span>{publishDate}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {article.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-3 flex-1">
          {article.description || 'No description available.'}
        </p>

        {/* Author */}
        {author && (
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 mb-4">
            <User className="w-3 h-3" />
            <span className="line-clamp-1">{author}</span>
          </div>
        )}

        {/* Read More Button */}
        <a
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium text-sm"
        >
          Read More
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
