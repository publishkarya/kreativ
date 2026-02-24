import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Eye, Clock, User } from 'lucide-react';
import { Work } from '../types';
import { formatDate } from '../lib/utils';

interface WorkCardProps {
  work: Work;
  index: number;
}

export function WorkCard({ work, index }: WorkCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white transition-all hover:shadow-xl hover:shadow-indigo-500/5"
    >
      <Link to={`/work/${work.id}`} className="aspect-[4/3] overflow-hidden">
        <img
          src={work.thumbnail_url}
          alt={work.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white opacity-0 transition-opacity group-hover:opacity-100">
          <div className="flex items-center gap-3">
            <img src={work.avatar_url} className="h-6 w-6 rounded-full border border-white/20" referrerPolicy="no-referrer" />
            <span className="text-xs font-medium">{work.display_name}</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider">
            <Eye className="h-3 w-3" />
            <span>{work.views}</span>
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600">
            {work.category_name}
          </span>
          <span className="text-[10px] text-slate-400">
            {formatDate(work.created_at)}
          </span>
        </div>
        <Link to={`/work/${work.id}`}>
          <h3 className="mb-2 text-lg font-semibold leading-tight text-slate-900 group-hover:text-indigo-600">
            {work.title}
          </h3>
        </Link>
        <p className="mb-4 line-clamp-2 text-sm text-slate-500">
          {work.description}
        </p>
        
        <div className="mt-auto flex flex-wrap gap-1">
          {work.tags.split(',').map(tag => (
            <span key={tag} className="rounded-md bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-500">
              #{tag.trim()}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
