// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set default values
    document.getElementById('references').value = 'Available upon request';
    updatePreview();
});

// Add new experience entry
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const newExperience = document.createElement('div');
    newExperience.className = 'experience-item';
    newExperience.innerHTML = `
        <div class="form-group">
            <label>Job Title *</label>
            <input type="text" class="exp-title" required placeholder="e.g., Senior Developer">
        </div>
        <div class="form-group">
            <label>Company Name *</label>
            <input type="text" class="exp-company" required placeholder="e.g., Tech Company (Pty) Ltd">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Start Date *</label>
                <input type="month" class="exp-start" required>
            </div>
            <div class="form-group">
                <label>End Date</label>
                <input type="month" class="exp-end" placeholder="Leave empty if current">
            </div>
        </div>
        <div class="form-group">
            <label>Responsibilities & Achievements</label>
            <textarea class="exp-description" rows="3" placeholder="Describe your key responsibilities and achievements..."></textarea>
        </div>
        <button type="button" class="btn-secondary" onclick="removeExperience(this)" style="background: #dc3545; margin-top: 10px;">Remove</button>
    `;
    container.appendChild(newExperience);
}

// Remove experience entry
function removeExperience(button) {
    const container = document.getElementById('experienceContainer');
    if (container.children.length > 1) {
        button.parentElement.remove();
    } else {
        alert('You must have at least one work experience entry');
    }
}

// Add new education entry
function addEducation() {
    const container = document.getElementById('educationContainer');
    const newEducation = document.createElement('div');
    newEducation.className = 'education-item';
    newEducation.innerHTML = `
        <div class="form-group">
            <label>Degree/Qualification *</label>
            <input type="text" class="edu-degree" required placeholder="e.g., Bachelor of Science in Computer Science">
        </div>
        <div class="form-group">
            <label>Institution *</label>
            <input type="text" class="edu-institution" required placeholder="e.g., University of Cape Town">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Year Completed *</label>
                <input type="number" class="edu-year" required placeholder="2020" min="1950" max="2100">
            </div>
            <div class="form-group">
                <label>Grade/Result</label>
                <input type="text" class="edu-grade" placeholder="e.g., Cum Laude">
            </div>
        </div>
        <button type="button" class="btn-secondary" onclick="removeEducation(this)" style="background: #dc3545; margin-top: 10px;">Remove</button>
    `;
    container.appendChild(newEducation);
}

// Remove education entry
function removeEducation(button) {
    const container = document.getElementById('educationContainer');
    if (container.children.length > 1) {
        button.parentElement.remove();
    } else {
        alert('You must have at least one education entry');
    }
}

// Format date for display
function formatDate(dateString) {
    if (!dateString) return 'Present';
    const date = new Date(dateString + '-01');
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

// Update preview
function updatePreview() {
    // Personal Information
    const fullName = document.getElementById('fullName').value || 'Your Name';
    const jobTitle = document.getElementById('jobTitle').value || 'Professional Title';
    const email = document.getElementById('email').value || 'email@example.com';
    const phone = document.getElementById('phone').value || '+27 XX XXX XXXX';
    const city = document.getElementById('city').value;
    const province = document.getElementById('province').value;
    const linkedin = document.getElementById('linkedin').value;
    
    document.getElementById('preview-name').textContent = fullName;
    document.getElementById('preview-title').textContent = jobTitle;
    document.getElementById('preview-email').textContent = email;
    document.getElementById('preview-phone').textContent = phone;
    
    // Location
    let location = '';
    if (city && province) {
        location = `${city}, ${province}`;
    } else if (city) {
        location = city;
    } else if (province) {
        location = province;
    }
    
    if (location) {
        document.getElementById('preview-location').textContent = location;
        document.getElementById('location-separator').style.display = 'inline';
    } else {
        document.getElementById('preview-location').textContent = '';
        document.getElementById('location-separator').style.display = 'none';
    }
    
    // LinkedIn
    if (linkedin) {
        document.getElementById('preview-linkedin').innerHTML = `<a href="${linkedin}" target="_blank" style="color: #667eea; text-decoration: none;">LinkedIn Profile</a>`;
        document.getElementById('linkedin-separator').style.display = 'inline';
    } else {
        document.getElementById('preview-linkedin').textContent = '';
        document.getElementById('linkedin-separator').style.display = 'none';
    }
    
    // Professional Summary
    const summary = document.getElementById('summary').value || 'Your professional summary will appear here...';
    document.getElementById('preview-summary').textContent = summary;
    
    // Work Experience
    const experienceItems = document.querySelectorAll('.experience-item');
    let experienceHTML = '';
    
    experienceItems.forEach(item => {
        const title = item.querySelector('.exp-title').value;
        const company = item.querySelector('.exp-company').value;
        const startDate = item.querySelector('.exp-start').value;
        const endDate = item.querySelector('.exp-end').value;
        const description = item.querySelector('.exp-description').value;
        
        if (title && company && startDate) {
            experienceHTML += `
                <div class="experience-entry">
                    <div class="job-header">
                        <div class="job-title">${title}</div>
                        <div class="job-date">${formatDate(startDate)} - ${formatDate(endDate)}</div>
                    </div>
                    <div class="company-name">${company}</div>
                    ${description ? `<div class="job-description">${description}</div>` : ''}
                </div>
            `;
        }
    });
    
    document.getElementById('preview-experience').innerHTML = experienceHTML || '<p class="placeholder">Add your work experience in the form</p>';
    
    // Education
    const educationItems = document.querySelectorAll('.education-item');
    let educationHTML = '';
    
    educationItems.forEach(item => {
        const degree = item.querySelector('.edu-degree').value;
        const institution = item.querySelector('.edu-institution').value;
        const year = item.querySelector('.edu-year').value;
        const grade = item.querySelector('.edu-grade').value;
        
        if (degree && institution && year) {
            educationHTML += `
                <div class="education-entry">
                    <div class="edu-header">
                        <div class="degree-name">${degree}</div>
                        <div class="edu-year">${year}</div>
                    </div>
                    <div class="institution-name">${institution}</div>
                    ${grade ? `<div class="edu-grade">${grade}</div>` : ''}
                </div>
            `;
        }
    });
    
    document.getElementById('preview-education').innerHTML = educationHTML || '<p class="placeholder">Add your education details in the form</p>';
    
    // Skills
    const skills = document.getElementById('skills').value;
    let skillsHTML = '';
    
    if (skills) {
        const skillsArray = skills.split(',').map(s => s.trim()).filter(s => s);
        skillsHTML = skillsArray.map(skill => `<span class="skill-tag">${skill}</span>`).join('');
    }
    
    document.getElementById('preview-skills').innerHTML = skillsHTML || '<p class="placeholder">Add your skills in the form</p>';
    
    // Languages
    const languages = document.getElementById('languages').value;
    if (languages) {
        document.getElementById('preview-languages').textContent = languages;
        document.getElementById('languages-section').style.display = 'block';
    } else {
        document.getElementById('languages-section').style.display = 'none';
    }
    
    // References
    const references = document.getElementById('references').value;
    if (references) {
        document.getElementById('preview-references').textContent = references;
        document.getElementById('references-section').style.display = 'block';
    } else {
        document.getElementById('references-section').style.display = 'none';
    }
}

// Download resume as PDF
async function downloadPDF() {
    // First update the preview to ensure it's current
    updatePreview();
    
    // Get the resume content element
    const resumeContent = document.querySelector('.resume-content');
    const fullName = document.getElementById('fullName').value || 'Resume';
    
    // Show loading message
    const downloadBtn = document.querySelector('.btn-success');
    const originalText = downloadBtn.textContent;
    downloadBtn.textContent = '⏳ Generating PDF...';
    downloadBtn.disabled = true;
    
    try {
        // Use html2canvas to capture the resume content
        const canvas = await html2canvas(resumeContent, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        });
        
        // Convert canvas to image
        const imgData = canvas.toDataURL('image/png');
        
        // Calculate dimensions for PDF (A4 size)
        const pdf = new jspdf.jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });
        
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * pageWidth) / canvas.width;
        
        let heightLeft = imgHeight;
        let position = 0;
        
        // Add image to PDF (handle multiple pages if needed)
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        
        while (heightLeft > 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }
        
        // Save the PDF
        const fileName = `${fullName.replace(/\s+/g, '_')}_CV.pdf`;
        pdf.save(fileName);
        
        // Show success message
        downloadBtn.textContent = '✅ Downloaded!';
        setTimeout(() => {
            downloadBtn.textContent = originalText;
            downloadBtn.disabled = false;
        }, 2000);
        
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Error generating PDF. Please try again.');
        downloadBtn.textContent = originalText;
        downloadBtn.disabled = false;
    }
}

// Add input event listeners to auto-update preview as user types
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('resumeForm');
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('input', updatePreview);
    });
});
