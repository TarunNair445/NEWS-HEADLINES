import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { api } from '../api/client';
import { logout, isAdmin } from '../auth';

type NewsItem = {
	id: string;
	title: string;
	source: string;
	url: string;
	publishedDate: string;
	category?: string;
};

type CategoryGroup = {
	name: string;
	icon: string;
	color: string;
	items: NewsItem[];
};

export default function Dashboard() {
	const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'));
	const [items, setItems] = useState<NewsItem[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	async function load(d: string) {
		setLoading(true);
		setError(null);
		try {
			const res = await api.get('/news', { params: { date: d } });
			setItems(res.data);
		} catch (e: any) {
			setError(e?.response?.data?.error || 'Failed to load');
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => { load(date); }, [date]);

	const navigate = useNavigate();

	// Categorize news items
	function categorizeNews(items: NewsItem[]): { featured: NewsItem[]; categories: CategoryGroup[] } {
		const categories: { [key: string]: NewsItem[] } = {
			'Politics': [],
			'Sports': [],
			'Technology': [],
			'Entertainment': [],
			'Science': [],
			'Business': [],
			'Health': [],
			'World News': [],
			'Other': []
		};

		const featured: NewsItem[] = [];
		const categorized: NewsItem[] = [];

		items.forEach(item => {
			const titleLower = item.title.toLowerCase();
			const sourceLower = item.source.toLowerCase();
			
			// Keywords for categorization
			const politicsKeywords = ['president', 'government', 'congress', 'senate', 'election', 'political', 'trump', 'biden', 'democrat', 'republican', 'policy', 'law', 'court', 'justice', 'fbi', 'cia', 'federal'];
			const sportsKeywords = ['game', 'player', 'team', 'sport', 'football', 'basketball', 'baseball', 'soccer', 'hockey', 'nfl', 'nba', 'mlb', 'nhl', 'championship', 'tournament', 'match', 'coach', 'score', 'win', 'loss', 'season'];
			const techKeywords = ['tech', 'technology', 'software', 'app', 'digital', 'ai', 'artificial intelligence', 'computer', 'internet', 'cyber', 'data', 'algorithm', 'startup', 'innovation', 'gadget', 'device', 'iphone', 'android', 'google', 'apple', 'microsoft', 'amazon'];
			const entertainmentKeywords = ['celebrity', 'movie', 'actor', 'actress', 'entertainment', 'hollywood', 'film', 'tv', 'television', 'show', 'music', 'singer', 'album', 'award', 'oscar', 'grammy', 'netflix', 'disney', 'marvel', 'star wars'];
			const scienceKeywords = ['science', 'research', 'study', 'discovery', 'scientist', 'space', 'nasa', 'astronaut', 'planet', 'earth', 'climate', 'environment', 'medical', 'medicine', 'disease', 'cure', 'experiment', 'lab', 'university', 'study'];
			const businessKeywords = ['business', 'economy', 'market', 'stock', 'trade', 'company', 'corporate', 'ceo', 'finance', 'financial', 'bank', 'investment', 'wall street', 'dollar', 'profit', 'revenue', 'merger', 'acquisition'];
			const healthKeywords = ['health', 'medical', 'doctor', 'hospital', 'patient', 'disease', 'illness', 'treatment', 'vaccine', 'covid', 'pandemic', 'healthcare', 'medicine', 'drug', 'therapy', 'surgery', 'diagnosis'];
			const worldKeywords = ['world', 'international', 'global', 'country', 'nation', 'war', 'peace', 'conflict', 'crisis', 'refugee', 'immigration', 'border', 'diplomat', 'embassy', 'united nations', 'europe', 'asia', 'africa', 'middle east'];

			// Check for featured (important sources or breaking news keywords)
			const importantSources = ['bbc', 'cnn', 'reuters', 'associated press', 'the new york times', 'washington post', 'wall street journal'];
			const breakingKeywords = ['breaking', 'urgent', 'alert', 'crisis', 'emergency', 'major', 'significant'];
			const isImportant = importantSources.some(src => sourceLower.includes(src)) || 
								breakingKeywords.some(keyword => titleLower.includes(keyword));

			if (isImportant && featured.length < 5) {
				featured.push(item);
				return;
			}

			// Categorize
			if (politicsKeywords.some(kw => titleLower.includes(kw))) {
				categories['Politics'].push(item);
			} else if (sportsKeywords.some(kw => titleLower.includes(kw))) {
				categories['Sports'].push(item);
			} else if (techKeywords.some(kw => titleLower.includes(kw))) {
				categories['Technology'].push(item);
			} else if (entertainmentKeywords.some(kw => titleLower.includes(kw))) {
				categories['Entertainment'].push(item);
			} else if (scienceKeywords.some(kw => titleLower.includes(kw))) {
				categories['Science'].push(item);
			} else if (businessKeywords.some(kw => titleLower.includes(kw))) {
				categories['Business'].push(item);
			} else if (healthKeywords.some(kw => titleLower.includes(kw))) {
				categories['Health'].push(item);
			} else if (worldKeywords.some(kw => titleLower.includes(kw))) {
				categories['World News'].push(item);
			} else {
				categories['Other'].push(item);
			}
		});

		// If no featured items, use first 5 items
		if (featured.length === 0 && items.length > 0) {
			featured.push(...items.slice(0, 5));
		}

		// Convert to CategoryGroup array with icons and colors
		const categoryGroups: CategoryGroup[] = [
			{ name: 'Politics', icon: '🏛️', color: '#dc3545', items: categories['Politics'] },
			{ name: 'Sports', icon: '⚽', color: '#28a745', items: categories['Sports'] },
			{ name: 'Technology', icon: '💻', color: '#007bff', items: categories['Technology'] },
			{ name: 'Entertainment', icon: '🎬', color: '#ffc107', items: categories['Entertainment'] },
			{ name: 'Science', icon: '🔬', color: '#17a2b8', items: categories['Science'] },
			{ name: 'Business', icon: '💼', color: '#6f42c1', items: categories['Business'] },
			{ name: 'Health', icon: '🏥', color: '#e83e8c', items: categories['Health'] },
			{ name: 'World News', icon: '🌍', color: '#20c997', items: categories['World News'] },
			{ name: 'Other', icon: '📰', color: '#6c757d', items: categories['Other'] }
		].filter(cat => cat.items.length > 0);

		return { featured, categories: categoryGroups };
	}

	const { featured, categories } = categorizeNews(items);

	return (
		<div style={{
			minHeight: '100vh',
			background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
			padding: '20px'
		}}>
			<div style={{
				maxWidth: '1200px',
				margin: '0 auto',
				background: 'white',
				borderRadius: '16px',
				boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
				padding: '30px',
				minHeight: 'calc(100vh - 40px)'
			}}>
				{/* Header */}
				<div style={{
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center',
					marginBottom: '30px',
					paddingBottom: '20px',
					borderBottom: '2px solid #f0f0f0'
				}}>
					<h1 style={{
						margin: 0,
						fontSize: '28px',
						fontWeight: '700',
						color: '#333',
						background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
						WebkitBackgroundClip: 'text',
						WebkitTextFillColor: 'transparent'
					}}>
						📰 News Headlines
					</h1>
					<div style={{ display: 'flex', gap: '10px' }}>
						{isAdmin() && (
							<button
								onClick={() => navigate('/admin/users')}
								style={{
									padding: '10px 20px',
									background: '#667eea',
									color: 'white',
									border: 'none',
									borderRadius: '8px',
									cursor: 'pointer',
									fontWeight: '500',
									transition: 'all 0.3s',
									boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)'
								}}
								onMouseEnter={(e) => {
									e.currentTarget.style.background = '#5568d3';
									e.currentTarget.style.transform = 'translateY(-2px)';
									e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
								}}
								onMouseLeave={(e) => {
									e.currentTarget.style.background = '#667eea';
									e.currentTarget.style.transform = 'translateY(0)';
									e.currentTarget.style.boxShadow = '0 2px 8px rgba(102, 126, 234, 0.3)';
								}}
							>
								Admin Panel
							</button>
						)}
						<button
							onClick={logout}
							style={{
								padding: '10px 20px',
								background: '#ff6b6b',
								color: 'white',
								border: 'none',
								borderRadius: '8px',
								cursor: 'pointer',
								fontWeight: '500',
								transition: 'all 0.3s',
								boxShadow: '0 2px 8px rgba(255, 107, 107, 0.3)'
							}}
							onMouseEnter={(e) => {
								e.currentTarget.style.background = '#ee5a5a';
								e.currentTarget.style.transform = 'translateY(-2px)';
								e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 107, 107, 0.4)';
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.background = '#ff6b6b';
								e.currentTarget.style.transform = 'translateY(0)';
								e.currentTarget.style.boxShadow = '0 2px 8px rgba(255, 107, 107, 0.3)';
							}}
						>
							Logout
						</button>
					</div>
				</div>

				{/* Date Selector */}
				<div style={{
					display: 'flex',
					gap: '12px',
					alignItems: 'center',
					marginBottom: '30px',
					padding: '20px',
					background: '#f8f9fa',
					borderRadius: '12px',
					flexWrap: 'wrap'
				}}>
					<label style={{
						fontWeight: '600',
						color: '#555',
						fontSize: '16px'
					}}>
						Select Date:
					</label>
					<input
						type="date"
						value={date}
						onChange={e => setDate(e.target.value)}
						style={{
							padding: '10px 15px',
							border: '2px solid #e0e0e0',
							borderRadius: '8px',
							fontSize: '16px',
							fontFamily: 'inherit',
							cursor: 'pointer',
							transition: 'all 0.3s',
							flex: '1',
							minWidth: '200px'
						}}
						onFocus={(e) => {
							e.currentTarget.style.borderColor = '#667eea';
							e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
						}}
						onBlur={(e) => {
							e.currentTarget.style.borderColor = '#e0e0e0';
							e.currentTarget.style.boxShadow = 'none';
						}}
					/>
					<button
						onClick={() => setDate(dayjs().subtract(1, 'day').format('YYYY-MM-DD'))}
						style={{
							padding: '10px 20px',
							background: '#6c757d',
							color: 'white',
							border: 'none',
							borderRadius: '8px',
							cursor: 'pointer',
							fontWeight: '500',
							transition: 'all 0.3s'
						}}
						onMouseEnter={(e) => {
							e.currentTarget.style.background = '#5a6268';
							e.currentTarget.style.transform = 'translateY(-2px)';
						}}
						onMouseLeave={(e) => {
							e.currentTarget.style.background = '#6c757d';
							e.currentTarget.style.transform = 'translateY(0)';
						}}
					>
						Yesterday
					</button>
					<button
						onClick={() => setDate(dayjs().format('YYYY-MM-DD'))}
						style={{
							padding: '10px 20px',
							background: '#28a745',
							color: 'white',
							border: 'none',
							borderRadius: '8px',
							cursor: 'pointer',
							fontWeight: '500',
							transition: 'all 0.3s'
						}}
						onMouseEnter={(e) => {
							e.currentTarget.style.background = '#218838';
							e.currentTarget.style.transform = 'translateY(-2px)';
						}}
						onMouseLeave={(e) => {
							e.currentTarget.style.background = '#28a745';
							e.currentTarget.style.transform = 'translateY(0)';
						}}
					>
						Today
					</button>
				</div>

				{/* Loading State */}
				{loading && (
					<div style={{
						textAlign: 'center',
						padding: '60px 20px',
						color: '#667eea',
						fontSize: '18px',
						fontWeight: '500'
					}}>
						<div style={{
							display: 'inline-block',
							width: '40px',
							height: '40px',
							border: '4px solid #f3f3f3',
							borderTop: '4px solid #667eea',
							borderRadius: '50%',
							animation: 'spin 1s linear infinite',
							marginBottom: '15px'
						}}></div>
						<br />
						Loading headlines...
					</div>
				)}

				{/* Error State */}
				{error && !loading && (
					<div style={{
						padding: '20px',
						background: '#fff3cd',
						border: '2px solid #ffc107',
						borderRadius: '8px',
						color: '#856404',
						marginBottom: '20px',
						fontWeight: '500'
					}}>
						⚠️ {error}
					</div>
				)}

				{/* News Items - Featured and Categorized */}
				{!loading && !error && (
					<div>
						{items.length === 0 ? (
							<div style={{
								textAlign: 'center',
								padding: '60px 20px',
								color: '#999'
							}}>
								<p style={{ fontSize: '18px', margin: 0 }}>No headlines found for this date.</p>
								<p style={{ fontSize: '14px', marginTop: '10px' }}>Try selecting a different date.</p>
							</div>
						) : (
							<>
								{/* Featured/Top Stories Section */}
								{featured.length > 0 && (
									<div style={{ marginBottom: '40px' }}>
										<div style={{
											display: 'flex',
											alignItems: 'center',
											gap: '10px',
											marginBottom: '20px',
											paddingBottom: '10px',
											borderBottom: '3px solid #667eea'
										}}>
											<span style={{ fontSize: '24px' }}>⭐</span>
											<h2 style={{
												margin: 0,
												fontSize: '24px',
												fontWeight: '700',
												color: '#333'
											}}>
												Top Stories
											</h2>
										</div>
										<div style={{
											display: 'grid',
											gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
											gap: '20px'
										}}>
											{featured.map((it) => (
												<div
													key={it.id}
													style={{
														background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
														border: '2px solid #667eea',
														borderRadius: '12px',
														padding: '20px',
														transition: 'all 0.3s ease',
														cursor: 'pointer',
														boxShadow: '0 4px 12px rgba(102, 126, 234, 0.15)',
														position: 'relative',
														overflow: 'hidden'
													}}
													onMouseEnter={(e) => {
														e.currentTarget.style.transform = 'translateY(-5px)';
														e.currentTarget.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.3)';
													}}
													onMouseLeave={(e) => {
														e.currentTarget.style.transform = 'translateY(0)';
														e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.15)';
													}}
													onClick={() => window.open(it.url, '_blank')}
												>
													<div style={{
														position: 'absolute',
														top: '0',
														left: '0',
														width: '5px',
														height: '100%',
														background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
													}}></div>
													<div style={{
														position: 'absolute',
														top: '10px',
														right: '10px',
														background: '#667eea',
														color: 'white',
														padding: '4px 8px',
														borderRadius: '12px',
														fontSize: '10px',
														fontWeight: '700',
														textTransform: 'uppercase'
													}}>
														Featured
													</div>
													<h3 style={{
														margin: '0 0 12px 0',
														fontSize: '18px',
														fontWeight: '700',
														color: '#333',
														lineHeight: '1.4',
														paddingLeft: '10px',
														paddingRight: '60px'
													}}>
														{it.title}
													</h3>
													<div style={{
														display: 'flex',
														alignItems: 'center',
														gap: '8px',
														paddingLeft: '10px',
														marginTop: '15px'
													}}>
														<span style={{
															display: 'inline-block',
															padding: '4px 12px',
															background: '#667eea',
															color: 'white',
															borderRadius: '20px',
															fontSize: '12px',
															fontWeight: '500'
														}}>
															{it.source}
														</span>
														<span style={{
															fontSize: '12px',
															color: '#999'
														}}>
															{dayjs(it.publishedDate).format('MMM D, YYYY')}
														</span>
													</div>
												</div>
											))}
										</div>
									</div>
								)}

								{/* Categorized News Sections */}
								{categories.map((category) => (
									<div key={category.name} style={{ marginBottom: '40px' }}>
										<div style={{
											display: 'flex',
											alignItems: 'center',
											gap: '12px',
											marginBottom: '20px',
											padding: '12px 20px',
											background: `${category.color}15`,
											borderRadius: '10px',
											borderLeft: `4px solid ${category.color}`
										}}>
											<span style={{ fontSize: '24px' }}>{category.icon}</span>
											<h2 style={{
												margin: 0,
												fontSize: '22px',
												fontWeight: '700',
												color: category.color
											}}>
												{category.name}
											</h2>
											<span style={{
												background: category.color,
												color: 'white',
												padding: '4px 12px',
												borderRadius: '20px',
												fontSize: '12px',
												fontWeight: '600',
												marginLeft: 'auto'
											}}>
												{category.items.length} {category.items.length === 1 ? 'article' : 'articles'}
											</span>
										</div>
										<div style={{
											display: 'grid',
											gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
											gap: '18px'
										}}>
											{category.items.map((it) => (
												<div
													key={it.id}
													style={{
														background: 'white',
														border: '1px solid #e0e0e0',
														borderRadius: '12px',
														padding: '20px',
														transition: 'all 0.3s ease',
														cursor: 'pointer',
														boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
														position: 'relative',
														overflow: 'hidden'
													}}
													onMouseEnter={(e) => {
														e.currentTarget.style.transform = 'translateY(-5px)';
														e.currentTarget.style.boxShadow = `0 8px 24px ${category.color}30`;
														e.currentTarget.style.borderColor = category.color;
													}}
													onMouseLeave={(e) => {
														e.currentTarget.style.transform = 'translateY(0)';
														e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
														e.currentTarget.style.borderColor = '#e0e0e0';
													}}
													onClick={() => window.open(it.url, '_blank')}
												>
													<div style={{
														position: 'absolute',
														top: '0',
														left: '0',
														width: '4px',
														height: '100%',
														background: category.color
													}}></div>
													<h3 style={{
														margin: '0 0 12px 0',
														fontSize: '17px',
														fontWeight: '600',
														color: '#333',
														lineHeight: '1.4',
														paddingLeft: '10px'
													}}>
														{it.title}
													</h3>
													<div style={{
														display: 'flex',
														alignItems: 'center',
														gap: '8px',
														paddingLeft: '10px',
														marginTop: '15px'
													}}>
														<span style={{
															display: 'inline-block',
															padding: '4px 12px',
															background: category.color,
															color: 'white',
															borderRadius: '20px',
															fontSize: '12px',
															fontWeight: '500'
														}}>
															{it.source}
														</span>
														<span style={{
															fontSize: '12px',
															color: '#999'
														}}>
															{dayjs(it.publishedDate).format('MMM D, YYYY')}
														</span>
													</div>
												</div>
											))}
										</div>
									</div>
								))}
							</>
						)}
					</div>
				)}
			</div>

			{/* Add CSS animation for spinner */}
			<style>{`
				@keyframes spin {
					0% { transform: rotate(0deg); }
					100% { transform: rotate(360deg); }
				}
			`}</style>
		</div>
	);
}


