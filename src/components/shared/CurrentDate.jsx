import { connection } from "next/server";
import { format } from "date-fns";

const CurrentDate = async () => {
    await connection();

    const currentDate = format(
        new Date(),
        "EEEE, MMM dd, yyyy"
    );

    return <p className="text-center">{currentDate}</p>;
};

export default CurrentDate;