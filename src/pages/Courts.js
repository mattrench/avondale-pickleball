import {Button, Table} from "react-bootstrap";

const Courts = (props) => {

    return (
        <div className="courts">
            <h1>Courts</h1>
            <Button variant="info" onClick={() => props.setShowCourts(false)}>Back to Player List</Button>
            {
                props.courts?.length > 0 ?
                    <div className={"court-list"}>
                        {
                            props.courts.map(court => {
                                return (
                                    <div key={"court-table-"+court.courtNumber} className={"court"}>
                                        <Table bordered={true} hover={true}>
                                            <tbody>
                                            <tr>
                                                <td colSpan={2}>
                                                    <span className={"court-header"}>Court {court.courtNumber}</span>
                                                    <br />
                                                    <span className={"court-subheader"}>Play to {court.playTo}</span>
                                                </td>
                                            </tr>
                                            {court.players.map(player => {
                                                return (
                                                    <tr>
                                                        <td>{player.Player}</td><td> {player["Average ALL"]}</td>
                                                    </tr>
                                                )
                                            })}
                                            </tbody>
                                        </Table>
                                    </div>
                                )
                            })
                        }
                    </div>
                    : <div>Not Enough Players To Calculate Courts</div>
            }
        </div>
    )
}; export default Courts;