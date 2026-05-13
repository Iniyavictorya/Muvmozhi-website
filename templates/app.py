import json
import os
from flask import Flask, render_template, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def load_schemes():
    try:
        with open('data/schemes.json', 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def generate_explanation(scheme, user_data, is_eligible, missing_criteria=None):
    if is_eligible:
        reasons = []
        if 'max_income' in scheme['criteria'] and int(user_data.get('income', 0)) <= scheme['criteria']['max_income']:
            reasons.append(f"your annual income is below ₹{scheme['criteria']['max_income']}")
        if 'occupation' in scheme['criteria'] and any(occ.lower() in user_data.get('occupation', '').lower() for occ in scheme['criteria']['occupation']):
            reasons.append(f"you are a {user_data.get('occupation')}")
        if 'state' in scheme['criteria'] and scheme['criteria']['state'] != ["All"] and any(st.lower() in user_data.get('state', '').lower() for st in scheme['criteria']['state']):
            reasons.append(f"you are from {user_data.get('state')}")
        
        reason_str = " and ".join(reasons) if reasons else "you meet the basic criteria"
        return f"You are eligible because {reason_str}."
    else:
        if missing_criteria:
            if missing_criteria == 'income':
                return f"Your income (₹{user_data.get('income')}) exceeds the maximum limit (₹{scheme['criteria']['max_income']})."
            elif missing_criteria == 'gender':
                return f"This scheme is specifically for {', '.join(scheme['criteria']['gender'])}s."
            elif missing_criteria == 'state':
                return f"This scheme is specific to residents of {', '.join(scheme['criteria']['state'])}."
            elif missing_criteria == 'age_too_low':
                return f"You must be at least {scheme['criteria']['min_age']} years old."
            elif missing_criteria == 'age_too_high':
                return f"You must be under {scheme['criteria']['max_age']} years old."
            elif missing_criteria == 'occupation':
                return f"This scheme requires the occupation to be: {', '.join(scheme['criteria']['occupation'])}."
        return "You do not meet the primary eligibility criteria for this scheme."

def check_eligibility(scheme, user_data):
    criteria = scheme.get('criteria', {})
    
    # Check income
    if 'max_income' in criteria:
        try:
            if int(user_data.get('income', 0)) > criteria['max_income']:
                return False, 'income'
        except ValueError:
            pass

    # Check state
    if 'state' in criteria and "All" not in criteria['state']:
        user_state = user_data.get('state', '').lower()
        if not any(st.lower() in user_state for st in criteria['state']):
            return False, 'state'

    # Check gender
    if 'gender' in criteria:
        user_gender = user_data.get('gender', '').lower()
        if user_gender and not any(g.lower() == user_gender for g in criteria['gender']):
            return False, 'gender'

    # Check age
    if 'min_age' in criteria:
        try:
            if int(user_data.get('age', 0)) < criteria['min_age']:
                return False, 'age_too_low'
        except ValueError:
            pass
            
    if 'max_age' in criteria:
        try:
            if int(user_data.get('age', 0)) > criteria['max_age']:
                return False, 'age_too_high'
        except ValueError:
            pass

    # Check occupation
    if 'occupation' in criteria:
        user_occ = user_data.get('occupation', '').lower()
        if user_occ and not any(occ.lower() in user_occ for occ in criteria['occupation']):
            return False, 'occupation'

    return True, None


@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/recommend', methods=['POST'])
def recommend():
    user_data = request.json
    all_schemes = load_schemes()
    
    eligible = []
    not_eligible = []
    possibly_eligible = []
    
    for scheme in all_schemes:
        is_eligible, missing_reason = check_eligibility(scheme, user_data)
        
        if is_eligible:
            scheme['explanation'] = generate_explanation(scheme, user_data, True)
            scheme['status'] = 'eligible'
            eligible.append(scheme)
        else:
            scheme['explanation'] = generate_explanation(scheme, user_data, False, missing_reason)
            scheme['status'] = 'not_eligible'
            if missing_reason == 'occupation':
                 scheme['status'] = 'possibly_eligible'
                 scheme['explanation'] = f"You might be eligible if your work aligns with: {', '.join(scheme['criteria']['occupation'])}. Verify exact definitions."
                 possibly_eligible.append(scheme)
            else:
                 not_eligible.append(scheme)
            
    return jsonify({
        "eligible": eligible,
        "possibly_eligible": possibly_eligible,
        "not_eligible": not_eligible
    })

if __name__ == '__main__':
    os.makedirs('templates', exist_ok=True)
    os.makedirs('static', exist_ok=True)
    os.makedirs('data', exist_ok=True)
    app.run(debug=True, port=5000)
