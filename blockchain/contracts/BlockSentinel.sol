// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract BlockSentinel {

    struct Incident {
        uint256 id;
        string title;
        string description;
        string severity;
        string reporter;
        uint256 timestamp;
    }

    uint256 private incidentCount;

    mapping(uint256 => Incident) private incidents;

    event IncidentReported(
        uint256 indexed id,
        string title,
        string severity,
        string reporter,
        uint256 timestamp
    );

    function reportIncident(
        string memory _title,
        string memory _description,
        string memory _severity,
        string memory _reporter
    ) public {

        incidentCount++;

        incidents[incidentCount] = Incident({
            id: incidentCount,
            title: _title,
            description: _description,
            severity: _severity,
            reporter: _reporter,
            timestamp: block.timestamp
        });

        emit IncidentReported(
            incidentCount,
            _title,
            _severity,
            _reporter,
            block.timestamp
        );
    }

    function getIncident(uint256 _id)
        public
        view
        returns (
            uint256,
            string memory,
            string memory,
            string memory,
            string memory,
            uint256
        )
    {
        Incident memory incident = incidents[_id];

        return (
            incident.id,
            incident.title,
            incident.description,
            incident.severity,
            incident.reporter,
            incident.timestamp
        );
    }

    function getIncidentCount() public view returns (uint256) {
        return incidentCount;
    }
}