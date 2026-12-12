import "./PageBreadcrumb.css";

function PageBreadcrumb({ items = [] }) {
	return (
		<nav className="page-breadcrumb" aria-label="Breadcrumb">
			{items.map((item, index) => (
				<span key={`${item}-${index}`}>
					{index > 0 && (
						<span className="page-breadcrumb-separator">/</span>
					)}
					{item}
				</span>
			))}
		</nav>
	);
}

export default PageBreadcrumb;
