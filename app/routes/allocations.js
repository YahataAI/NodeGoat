const AllocationsDAO = require("../data/allocations-dao").AllocationsDAO;
const {
    environmentalScripts
} = require("../../config/config");

function AllocationsHandler(db) {
    "use strict";

    const allocationsDAO = new AllocationsDAO(db);

    this.displayAllocations = (req, res, next) => {
        /*
        // Fix for A4 Insecure DOR -  take user id from session instead of from URL param
        const { userId } = req.session;
        */
        const {
            userId
        } = req.params;
        const {
            threshold
        } = req.query;

        let parsedThreshold;
        if (threshold !== undefined && threshold !== "") {
            if (typeof threshold !== "string" ||
                !/^\d+(?:\.\d+)?$/.test(threshold) ||
                !Number.isFinite(Number(threshold)) || Number(threshold) > 99) {
                return res.status(400).send("Invalid stocks threshold");
            }
            parsedThreshold = Number(threshold);
        }

        allocationsDAO.getByUserIdAndThreshold(userId, parsedThreshold, (err, allocations) => {
            if (err) return next(err);
            return res.render("allocations", {
                userId,
                allocations,
                environmentalScripts
            });
        });
    };
}

module.exports = AllocationsHandler;
