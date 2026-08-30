function Practice () {
    const students = ["Raushan"]


    return (
        <>
            {/* <p>{students.length && 'No Student Found'}</p> */}

            {/* 1st Way  */}

            {/* <p>{students.length === 0 && 'No Student Found'}</p> */}

            {/* 2nd way */}

            {/* <p>{!students.length && 'No Student Found'}</p> */}

            {/* 3rd Way */}

             <p>{Boolean(!students.length) && 'No Student Found'}</p>

            <p>Number of Student : {students.length}</p>
        </>
    )
}

export default Practice;