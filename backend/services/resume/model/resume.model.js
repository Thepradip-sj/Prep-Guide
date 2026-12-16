import mongoose from "mongoose";

const resumeSchema=mongoose.Schema(
    {
        userId:{
            type:mongoose.Schema.Types.ObjectId,
            required:true,
            unique:true,
            index:true,
        },
        extractedText:{
            type:String,
            required:true,
        },
        score:{
            type:Number,
            default:0,
        },
        summary:{
            type:String,
            default:"",
        },
        name: {
            type: String,
            default: "",
        },
        // Recommended additions for a resume parsing app:
        email: {
            type: String,
            lowercase: true,
            
            default: "",
        },
        phone: {
            type: String,
            default: "",
        },
        skills: {
            type: [String],
            default: [],
        },
        projects: {
      type: [
        {
          name: {
            type: String,
            default: "",
          },
          description: {
            type: String,
            default: "",
          },
        },
      ],
      default: [],
    },

    experience: {
      type: [
        {
          title: {
            type: String,
            default: "",
          },
          company: {
            type: String,
            default: "",
          },
          location: {
            type: String,
            default: "",
          },
          period: {
            type: String,
            default: "",
          },
          responsibilities: {
            type: [String],
            default: [],
          },
        },
      ],
      default: [],
    },

    education: {
      type: [
        {
          institution: {
            type: String,
            default: "",
          },
          degree: {
            type: String,
            default: "",
          },
          location: {
            type: String,
            default: "",
          },
          cgpa: {
            type: String,
            default: "",
          },
          percentage: {
            type: String,
            default: "",
          },
          period: {
            type: String,
            default: "",
          },
          coursework: {
            type: [String],
            default: [],
          },
        },
      ],
      default: [],
    },

        strengths: 
            {
                type:[String],
                default:[],
            },
        weakness: 
            {
                type:[String],
                default:[],
            },
        missingSkills: 
            {
                type:[String],
                default:[],
            },
        suggestedRole: 
            {
                type:String,
                default:"",
            },
        recommendations: 
            {
                type:[String],
                default:[],
            },
        },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    }
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;