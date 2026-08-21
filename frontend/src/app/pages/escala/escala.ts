import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-escala',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './escala.html',
  styleUrls: ['./escala.css']
})
export class EscalaComponent implements OnInit {
  motoristas: any[] = [];
  onibus: any[] = [];
  linhas: any[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados() {
    // Puxa os motoristas
    this.apiService.getMotoristas().subscribe({
      next: (dados) => {console.log('Motoristas recebidos:', dados); this.motoristas = dados; 
        console.log('Motoristas na variavel:', this.motoristas);
       },
      error: (erro) => { console.error('Erro ao buscar motoristas:', erro); }
    });

    // Puxa os ônibus
    this.apiService.getOnibus().subscribe({
      next: (dados) => { this.onibus = dados; },
      error: (erro) => { console.error('Erro ao buscar ônibus:', erro); }
    });

    // Puxa as linhas
    this.apiService.getLinhas().subscribe({
      next: (dados) => { this.linhas = dados; },
      error: (erro) => { console.error('Erro ao buscar linhas:', erro); }
    });
  }
}