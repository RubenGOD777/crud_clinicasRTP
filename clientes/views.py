from django.shortcuts import render, redirect, get_object_or_404
from .forms import ClienteForm, RegistroForm
from .models import Cliente

from django.http import HttpResponse
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter, landscape
import datetime
from django.contrib.auth.decorators import login_required
from django.contrib.auth import logout
from django.db.models import Q
# Create your views here.

@login_required
def create_cliente(request):
    if request.method == 'POST':
        form = ClienteForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('clientes_list')
    else:
        form = ClienteForm()
    return render(request, 'clientes/cliente_form.html', {'form': form})


def clientes_list(request):
    query = request.GET.get('q')
    if query:
        clientes = Cliente.objects.filter(Q(nombre__icontains=query) | Q(apellidos__icontains=query)
        )
    else:
        clientes = Cliente.objects.all()
    return render(request, 'clientes/cliente_list.html', {'clientes': clientes})

@login_required 
def delete_cliente(request, pk):
    cliente = get_object_or_404(Cliente, pk=pk)
    if request.method=='POST':
        cliente.delete()
        return redirect('clientes_list')
    return render(request, 'clientes/cliente_confirm_delete.html', {'cliente':cliente})

@login_required
def update_cliente(request, pk):
    cliente = get_object_or_404(Cliente, pk=pk)
    if request.method == 'POST':
        form = ClienteForm(request.POST, instance=cliente)
        if form.is_valid():
            form.save()
            return redirect('clientes_list')
    else:
        form = ClienteForm(instance=cliente)
    return render(request, 'clientes/cliente_form.html', {'form': form, 'cliente': cliente})

def generar_pdf_pacientes(request):
    response = HttpResponse(content_type='application/pdf')
    response['Content-Disposition'] = 'inline; filename="pacientes.pdf"'
    pdf = canvas.Canvas(response, pagesize=letter)
    pdf.setTitle("Reporte de Pacientes")
    
    width, height = letter
    pdf.setFont("Helvetica-Bold", 16)
    texto = "Reporte de Pacientes"
    pdf.drawString(100, height - 50, texto)
    
    #Encabezado de la tabla
    encabezados = ["Nombre", "Apellido", "Fecha de Nacimiento"]
    x_inicial = 100
    y = height - 80
    pdf.setFont("Helvetica-Bold", 12)
    for i, encabezado in enumerate(encabezados):
        pdf.drawString(x_inicial + i * 150, y, encabezado)

    y -= 20
    pdf.line(100, y, width - 100, y)

    y-= 20
    query = request.GET.get('q')
    if query:
        pacientes = Cliente.objects.filter(Q(nombre__icontains=query) | Q(apellidos__icontains=query))

    else:
        pacientes = Cliente.objects.all()
    pdf.setFont("Helvetica", 16)
    for paciente in pacientes:

        pdf.drawString(100, y, paciente.nombre)
      
        pdf.drawString(250, y, paciente.apellidos) 
        
        pdf.drawString(400, y, paciente.fecha_nac.strftime("%d-%m-%Y")) 

        y-=15

        fecha_generacion = datetime.date.today().strftime("%d-%m-%Y")
        pdf.drawString(30,20, f"Fecha de generación: {fecha_generacion}")
        

    pdf.showPage()
    pdf.save()
    return response

def register(request):
    if request.method == 'POST':
        form = RegistroForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('login')

    else:
        form = RegistroForm()
    return render(request, 'registration/register.html', {'form': form})

def logout_view(request):
    logout(request)
    return redirect('login')

def index(request):
    return render(request, "clientes/index.html")   

