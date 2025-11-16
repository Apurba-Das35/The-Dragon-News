import { FaShareAlt, FaEye, FaStar } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa";
const NewsCard = ({ news }) => {
    const {
        title,
        author,
        thumbnail_url,
        details,
        rating,
        total_view,
    } = news;

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    return (
        <div className=" mb-6 rounded-xl shadow-sm bg-base-100">
            {/* Header */}
            <div className="flex p-4 items-center justify-between bg-base-200">
                <div className="flex items-center gap-3">
                    <img
                        src={author.img}
                        className="w-12 h-12 rounded-full object-cover"
                        alt="Author"
                    />

                    <div>
                        <h2 className="font-semibold">{news.author.name}</h2>
                        <p className="text-sm text-gray-500">{formatDate(news.author.published_date)}</p>
                    </div>
                </div>

                <button className="text-xl text-gray-600 hover:text-gray-800 flex gap-1">
                    <FaRegBookmark />
                    <FaShareAlt />
                </button>
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold mt-4">{title}</h2>

            {/* Thumbnail */}
            <div className="mt-4">
                <img
                    src={thumbnail_url}
                    className="w-full h-60 object-cover rounded-xl"
                    alt="News Thumbnail"
                />
            </div>

            {/* Details */}
            <p className="text-gray-600 text-sm mt-3">
                {details.slice(0, 200)}...
                <span className="text-orange-600 font-medium cursor-pointer"> Read More</span>
            </p>

            {/* Footer Info */}
            <div className="flex items-center justify-between mt-4">
                {/* Rating */}
                <div className="flex items-center gap-1 text-orange-500">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <span className="text-gray-700 ml-2">{rating.number}</span>
                </div>

                {/* Views */}
                <div className="flex items-center gap-2 text-gray-500">
                    <FaEye /> {total_view}
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
