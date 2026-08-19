export default function Nav() {

    const clickHanderNav = () => {
        console.log('output');
        
    }

    return (
        <div className='navdiv' >
            <nav className='navBar'>
                {/* links nav Bar */}
                <div className='navText'>
                    <p
                        className='BTNBar '>
                        SELECT INDUSTRY
                    </p>
                </div>
                <button
                    className='BTNBar'
                    onClick={clickHanderNav}>
                    Athietics
                </button>
                <button
                    className='BTNBar'
                    onClick={clickHanderNav}>
                    Construction
                </button>
                <button
                    className='BTNBar'
                    onClick={clickHanderNav}>
                    Parks Districts
                </button>
                <button
                    className='BTNBar'
                    onClick={clickHanderNav}>
                    Mor
                </button>
                <button
                    className='BTNBar'
                    onClick={clickHanderNav}>
                    Search
                </button>
                <button
                    className='BTNBar TryFree'
                    onClick={clickHanderNav}>
                    Try Free
                </button>

            </nav>

        </div>
    )
}