from flask import Blueprint, request, jsonify
from datetime import datetime

bp = Blueprint('employeecards', __name__, url_prefix='/api/finance/employeecards')

@bp.route('/', methods=['GET'])
def get_employeecards():
    """Get EmployeeCards information"""
    return jsonify({
        'feature': 'EmployeeCards',
        'description': 'Employee purchasing cards',
        'endpoint': '/api/finance/employeecards',
        'timestamp': datetime.now().isoformat()
    })

@bp.route('/process', methods=['POST'])
def process_employeecards():
    """Process EmployeeCards request"""
    data = request.get_json()
    # Add processing logic
    return jsonify({
        'status': 'processing',
        'data': data,
        'message': 'EmployeeCards request received'
    })
