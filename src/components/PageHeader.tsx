import { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  rightAction?: ReactNode;
}

const PageHeader = ({ title, subtitle, showBack, rightAction }: PageHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className="page-header flex items-center justify-between">
      <div className="flex items-center gap-2">
        {showBack && (
          <button onClick={() => navigate(-1)} className="p-1 -ml-1 rounded-lg hover:bg-white/10">
            <ArrowLeft size={18} />
          </button>
        )}
        <div>
          <h1 className="page-header-title">{title}</h1>
          {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
        </div>
      </div>
      {rightAction}
    </div>
  );
};

export default PageHeader;
