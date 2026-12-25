
export const fields = {

    title: {
        label: "Title",
        type: "text"
    },

    type: {
        label: "Type",
        type: "text"
    },

    people: {
        label: "People",
        type: "text",
        optional: true
    },

    location: {
        label: "Location",
        type: "text"
    },

    date: {
        label: "Date",
        type: "date"
    },

    startTime: {
        label: "Start Time",
        type: "time"
    },

    endTime: {
        label: "End Time",
        type: "time",
        optional: true
    },

    notes: {
        label: "Notes",
        type: "textarea",
        optional: true
    }

};


export const categories = {

    movie: {
        fields: [
            "title",
            "date",
            "location",
            "startTime",
            "endTime",
            "notes"
        ]
    },

    tv_show: {
        fields: [
            "title",
            "date",
            "location",
            "startTime",
            "endTime",
            "notes"
        ]
    },

    board_game: {
        fields: [
            "title",
            "date",
            "location",
            "startTime",
            "endTime",
            "people",
            "notes"
        ],

        overrides: {
            people: { label: "Winner" }
        }
    },

    video_game: {
        fields: [
            "title",
            "date",
            "location",
            "startTime",
            "endTime",
            "people",
            "notes"
        ],

        overrides: {
            people: { label: "Winner" }
        }
    },

    show: {
        fields: [
            "title",
            "type",
            "date",
            "location",
            "startTime",
            "endTime",
            "notes"
        ]
    },

    sports: {
        fields: [
            "title",
            "type",
            "date",
            "location",
            "startTime",
            "endTime",
            "notes"
        ]
    },

    date: {
        fields: [
            "type",
            "date",
            "location",
            "startTime",
            "endTime",
            "notes"
        ]
    },

    hangout: {
        fields: [
            "type",
            "people",
            "date",
            "location",
            "startTime",
            "endTime",
            "notes"
        ]
    },

    drive: {
        fields: [
            "date",
            {
                field: "location",
                id: "startLocation",
                label: "Starting Location"
            },
            {
                field: "location",
                id: "endLocation",
                label: "Destination"
            },
            "startTime",
            "endTime",
            "notes"
        ]
    },

    shopping: {
        fields: [
            "date",
            "location",
            "startTime",
            "endTime",
            "notes"
        ]
    },

    meal: {
        fields: [
            "date",
            "startTime",
            "people",
            "notes"
        ],

        overrides: {
            people: { label: "Cook" }
        }
    },

    food_delivery: {
        fields: [
            "type",
            "date",
            "startTime",
            "location",
            "notes"
        ]
    },

    coffee: {
        fields: [
            "date",
            "location",
            "startTime",
            "notes"
        ]
    },

    grocery: {
        fields: [
            "date",
            "location",
            "startTime",
            "endTime",
            "notes"
        ]
    },

    gift: {
        fields: [
            "type",
            "date",
            "people",
            "notes"
        ],

        overrides: {
            type: {label: "Gift"},
            people: { label: "Gift Giver" }
        }
    },

    other: {
        fields: [
            "title",
            "type",
            "people",
            "location",
            "date",
            "startTime",
            "endTime",
            "notes"
        ]
    }

};
