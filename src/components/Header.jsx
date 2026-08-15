
 function Header({
		completedCount = 2,
		totalCount = 2,
		dateRange = 'Apr 6 - Apr 12',
		onPrevWeek,
		onNextWeek,
 }) {
		return (
			<header className='w-full mb-lg'>
				<div className='flex flex-col sm:flex-row items-center justify-between gap-base'>
					{/* Title & Progress Summary */}
					<div>
						<h1 className='text-3xl sm:text-4xl font-bold mb-1 tracking-tight '>
							Habit Tracker
						</h1>
						<p className='text-text-sub text-sm sm:text-base text-center sm:text-left'>{`${completedCount}/${totalCount} done Today`}</p>
					</div>

					{/* Date & Navigation Controls */}
					<div className='flex flex-col items-center gap-sm'>
						<time className='text-text-sub text-sm font-medium'>
							{dateRange}
						</time>
						<div className='flex items-center  gap-base'>
							<button type='button' onClick={onPrevWeek}  aria-label="Previous week" className='bg-accent hover:opacity-90 active:scale-95 transition-all  px-4 py-2 rounded-md font-medium focus-visible:outline-2 focus-visible:outline-white cursor-pointer'>
								Prev
							</button>
							<button type='button' onClick={onNextWeek}  aria-label="Next week" className='bg-accent hover:opacity-90 active:scale-95 transition-all  px-4 py-2 rounded-md font-medium focus-visible:outline-2 focus-visible:outline-white cursor-pointer '>
								Next  
							</button>
						</div>
					</div>
				</div>
			</header>
		);
 };


export default Header
