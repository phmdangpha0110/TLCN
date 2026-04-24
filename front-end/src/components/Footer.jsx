import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full mt-12 border-t border-slate-800 bg-slate-950 text-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand / contact */}
          <div>
            <h2 className="text-2xl font-semibold text-white">DKStory</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Nền tảng đọc truyện với giao diện hiện đại, tập trung vào trải
              nghiệm đọc mượt mà và dễ chịu.
            </p>

            <div className="mt-5 space-y-2 text-sm">
              <a
                href="mailto:contact@dkstory.com"
                className="block text-slate-200 transition hover:text-amber-300"
              >
                📧 contact@dkstory.com
              </a>
              <a
                href="mailto:support@dkstory.com"
                className="block text-slate-200 transition hover:text-amber-300"
              >
                🛠 support@dkstory.com
              </a>
            </div>
          </div>

          {/* Thể loại */}
          <div>
            <h3 className="text-lg font-semibold text-white">Thể loại</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  to="/genres?g=Huyền huyễn"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Huyền huyễn
                </Link>
              </li>
              <li>
                <Link
                  to="/genres?g=Kiếm hiệp"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Kiếm hiệp
                </Link>
              </li>
              <li>
                <Link
                  to="/genres?g=Tiên hiệp"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Tiên hiệp
                </Link>
              </li>
              <li>
                <Link
                  to="/genres?g=Xuyên không"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Xuyên không
                </Link>
              </li>
              <li>
                <Link
                  to="/genres?g=Đô thị"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Đô thị
                </Link>
              </li>
            </ul>
          </div>

          {/* Khám phá */}
          <div>
            <h3 className="text-lg font-semibold text-white">Khám phá</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  to="/home"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link
                  to="/authors"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Tác giả
                </Link>
              </li>
              <li>
                <Link
                  to="/library"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Thư viện
                </Link>
              </li>
              <li>
                <Link
                  to="/favorites"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Yêu thích
                </Link>
              </li>
              <li>
                <Link
                  to="/chat"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Chat
                </Link>
              </li>
            </ul>
          </div>

          {/* Gợi ý */}
          <div>
            <h3 className="text-lg font-semibold text-white">Đề xuất</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  to="/genres"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Truyện mới cập nhật
                </Link>
              </li>
              <li>
                <Link
                  to="/genres"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Truyện nổi bật
                </Link>
              </li>
              <li>
                <Link
                  to="/genres"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Truyện đang đọc nhiều
                </Link>
              </li>
              <li>
                <Link
                  to="/genres"
                  className="text-slate-200 transition hover:text-amber-300"
                >
                  Truyện hoàn thành
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-400">
          © 2025 DKStory. All rights reserved.
        </div>
      </div>
    </footer>
  );
}