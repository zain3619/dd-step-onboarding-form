import { getServerSession } from "next-auth/next";
import { authOptions } from "../../lib/auth-config";

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: 'Method not allowed' });
    }
    try {
        const session = await getServerSession(req, res, authOptions);
        const sid = session?.user?.sid;

        if (!sid) {
            return res.status(401).json({ success: false, error: 'Missing authentication cookies' });
        }

        // Access request body directly
            const { profileName, caseTitle, caseReason, caseSummary, caseStatus, selectedService, attachments, who_for, age, municipality, barangay, relative_name, relative_date_of_birth, selected_school, institution_name, academic_system, starting_year, ending_year, number_of_semesters, current_semester, current_year, degree_level, course_program, selected_hospital } = req.body;

            if (!profileName) {
            return res.status(400).json({ success: false, error: 'Profile name is required' });
        }
        const requiredDocuments = [];
        if (attachments && typeof attachments === 'object') {
            Object.entries(attachments).forEach(([fileType, fileUrl]) => {
                if (fileUrl) {
                    requiredDocuments.push({
                        parentfield: 'attachments',
                        parenttype: 'Assistance Requests',
                        file_name: fileType, // Using file type as name for now
                        file_url: fileUrl,
                        file_type: fileType,
                        doctype: 'Assistance Requests Attachments',
                    });
                }
            });
        }
        const clientData = {
            client_profile: profileName,
            case_title: caseTitle,
            reason: caseReason,
            case_summary: caseSummary,
            case_status: "Open",
            selected_service: selectedService,
            note: '',
            message: '',
            attachments: requiredDocuments,
           who_for: who_for,
           age: age,
           municipality: municipality,
           barangay: barangay,
           relative_name: relative_name,
           relative_date_of_birth: relative_date_of_birth,
           selected_school: selected_school,
           institution_name: institution_name,
           academic_system: academic_system,
           starting_year: starting_year,
           ending_year: ending_year,
           number_of_semesters: number_of_semesters,
           current_semester: current_semester,
           current_year: current_year,
           degree_level: degree_level,
           course_program: course_program,
           selected_hospital: selected_hospital,
        };
        console.log('Client Data:', clientData);

        // Fetch client assistance cases from Frappe API
        const response = await fetch(`${process.env.NEXT_PUBLIC_FRAPPE_URL}/api/resource/Assistance Requests`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Cookie: `sid=${sid};`,
            },
            body: JSON.stringify(clientData),
        });

        // Read response as text first to check if it's JSON
        const responseText = await response.text();
        let data;
        
        try {
            // Try to parse as JSON
            data = JSON.parse(responseText);
        } catch (parseError) {
            // Response is not JSON (likely HTML error page)
            console.error('Non-JSON response from Frappe API:', responseText.substring(0, 500));
            return res.status(500).json({
                success: false,
                error: `Frappe API returned an error. Status: ${response.status}. The response was not valid JSON.`,
            });
        }
        
        console.log('Frappe Response Data:', data);

        // Check if session has expired
        if (data.session_expired === 1) {
            return res.status(401).json({
                success: false,
                session_expired: true,
                error: 'Session expired. Please logout and login again.',
            });
        }

        if (!response.ok || data.exc_type) {
            const errorMessage = data.message || data.exception || data.error || 'Failed to create assistance case';
            return res.status(500).json({
                success: false,
                error: errorMessage,
            });
        }

        // Return the assistance cases data
        return res.status(200).json({
            success: true,
            data: data.data,
            message: 'Assistance case created successfully',
        });
    } catch (error) {
        console.error('Fetch assistance cases error:', error);
        return res.status(500).json({
            success: false,
            error: error.message || 'An error occurred while fetching assistance cases',
        });
    }
}