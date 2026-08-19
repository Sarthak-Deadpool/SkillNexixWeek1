import React from 'react';

const Card = ({
  image,
  category = 'Technology',
  title = 'Building Scalable Web Applications',
  description = 'Learn modern best practices for designing scalable, maintainable front-end systems using React and Tailwind CSS.',
  author = {
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
    date: 'Aug 18, 2026',
  },
  onActionClick,
}) => {
  return (
    <div className="max-w-sm rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between">
      <div>
        {/* Card Media Header */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
          <img
            src={
              image ||
              'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80'
            }
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <span className="absolute top-3 right-3 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            {category}
          </span>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-2.5">
          <h3 className="text-lg font-bold text-slate-900 leading-snug hover:text-blue-600 transition-colors cursor-pointer">
            {title}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Card Footer / Metadata */}
      <div className="border-t border-slate-100 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <img
            src={author.avatar}
            alt={author.name}
            className="h-8 w-8 rounded-full object-cover"
          />
          <div>
            <p className="text-xs font-semibold text-slate-800">{author.name}</p>
            <p className="text-[11px] text-slate-400">{author.date}</p>
          </div>
        </div>

        <button
          onClick={onActionClick}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          Read more &rarr;
        </button>
      </div>
    </div>
  );
};

export default Card;