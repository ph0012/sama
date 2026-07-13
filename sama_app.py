import sqlite3
from datetime import datetime
from pathlib import Path


class SistemaSAMA:
    def __init__(self, db_path="sama.db"):
        self.db_path = Path(db_path)
        self._criar_banco()

    def _criar_banco(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS produtores (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                cpf_cnpj TEXT,
                endereco TEXT,
                telefone TEXT,
                cultura TEXT,
                data_cadastro TEXT NOT NULL
            )
            """
        )
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS demandas (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                produtor_id INTEGER NOT NULL,
                categoria TEXT NOT NULL,
                descricao TEXT NOT NULL,
                prioridade TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'Pendente',
                data_abertura TEXT NOT NULL,
                data_atendimento TEXT
            )
            """
        )
        conn.commit()
        conn.close()

    def adicionar_produtor(self, nome, cpf_cnpj, endereco, telefone, cultura):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute(
            """
            INSERT INTO produtores (nome, cpf_cnpj, endereco, telefone, cultura, data_cadastro)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (nome, cpf_cnpj, endereco, telefone, cultura, datetime.now().strftime("%d/%m/%Y %H:%M")),
        )
        conn.commit()
        conn.close()

    def adicionar_demanda(self, produtor_id, categoria, descricao, prioridade):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute(
            """
            INSERT INTO demandas (produtor_id, categoria, descricao, prioridade, status, data_abertura)
            VALUES (?, ?, ?, ?, 'Pendente', ?)
            """,
            (produtor_id, categoria, descricao, prioridade, datetime.now().strftime("%d/%m/%Y %H:%M")),
        )
        conn.commit()
        conn.close()

    def listar_produtores(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT id, nome, cpf_cnpj, endereco, telefone, cultura, data_cadastro FROM produtores ORDER BY id")
        dados = cursor.fetchall()
        conn.close()
        return dados

    def listar_demandas(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT id, produtor_id, categoria, descricao, prioridade, status, data_abertura, data_atendimento FROM demandas ORDER BY id")
        dados = cursor.fetchall()
        conn.close()
        return dados

    def atender_demanda(self, demanda_id):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute(
            "UPDATE demandas SET status = 'Atendida', data_atendimento = ? WHERE id = ?",
            (datetime.now().strftime("%d/%m/%Y %H:%M"), demanda_id),
        )
        conn.commit()
        conn.close()

    def obter_resumo(self):
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM produtores")
        produtores = cursor.fetchone()[0]
        cursor.execute("SELECT COUNT(*) FROM demandas")
        demandas_total = cursor.fetchone()[0]
        cursor.execute("SELECT COUNT(*) FROM demandas WHERE status = 'Pendente'")
        demandas_pendentes = cursor.fetchone()[0]
        cursor.execute("SELECT COUNT(*) FROM demandas WHERE status = 'Atendida'")
        demandas_atendidas = cursor.fetchone()[0]
        conn.close()
        return {
            "produtores": produtores,
            "demandas_total": demandas_total,
            "demandas_pendentes": demandas_pendentes,
            "demandas_atendidas": demandas_atendidas,
        }


def ler_texto(mensagem):
    return input(mensagem).strip()


def exibir_menu():
    print("\n=== SAMA - Secretaria de Agricultura ===")
    print("1 - Cadastrar produtor")
    print("2 - Registrar demanda")
    print("3 - Listar produtores")
    print("4 - Listar demandas")
    print("5 - Marcar demanda como atendida")
    print("6 - Ver resumo")
    print("0 - Sair")


def main():
    sistema = SistemaSAMA("sama.db")
    print("Sistema SAMA inicializado.")

    while True:
        exibir_menu()
        opcao = ler_texto("Escolha uma opção: ")

        if opcao == "1":
            print("\nCadastro de produtor")
            nome = ler_texto("Nome: ")
            cpf_cnpj = ler_texto("CPF/CNPJ: ")
            endereco = ler_texto("Endereço: ")
            telefone = ler_texto("Telefone: ")
            cultura = ler_texto("Cultura principal: ")
            sistema.adicionar_produtor(nome, cpf_cnpj, endereco, telefone, cultura)
            print("Produtor cadastrado com sucesso.")

        elif opcao == "2":
            print("\nRegistro de demanda")
            produtores = sistema.listar_produtores()
            if not produtores:
                print("Nenhum produtor cadastrado ainda.")
                continue
            print("Produtores disponíveis:")
            for produtor in produtores:
                print(f"{produtor[0]} - {produtor[1]} | {produtor[4]}")
            produtor_id = int(ler_texto("Digite o ID do produtor: "))
            categoria = ler_texto("Categoria da demanda: ")
            descricao = ler_texto("Descrição: ")
            prioridade = ler_texto("Prioridade (Alta/Media/Baixa): ")
            sistema.adicionar_demanda(produtor_id, categoria, descricao, prioridade)
            print("Demanda registrada com sucesso.")

        elif opcao == "3":
            produtores = sistema.listar_produtores()
            if not produtores:
                print("Nenhum produtor cadastrado.")
            else:
                print("\nProdutores cadastrados:")
                for produtor in produtores:
                    print(f"ID {produtor[0]} | {produtor[1]} | CPF/CNPJ: {produtor[2]} | Cult.: {produtor[5]} | Tel.: {produtor[4]}")

        elif opcao == "4":
            demandas = sistema.listar_demandas()
            if not demandas:
                print("Nenhuma demanda cadastrada.")
            else:
                print("\nDemandas cadastradas:")
                for demanda in demandas:
                    print(f"ID {demanda[0]} | Produtor {demanda[1]} | {demanda[2]} | {demanda[4]} | Status: {demanda[5]} | {demanda[3]}")

        elif opcao == "5":
            demandas = sistema.listar_demandas()
            if not demandas:
                print("Nenhuma demanda cadastrada.")
            else:
                print("Demandas pendentes:")
                for demanda in demandas:
                    if demanda[5] == "Pendente":
                        print(f"{demanda[0]} - {demanda[2]} | {demanda[3]}")
                demanda_id = int(ler_texto("Digite o ID da demanda a ser atendida: "))
                sistema.atender_demanda(demanda_id)
                print("Demanda marcada como atendida.")

        elif opcao == "6":
            resumo = sistema.obter_resumo()
            print("\nResumo geral:")
            print(f"Produtores cadastrados: {resumo['produtores']}")
            print(f"Demandas totais: {resumo['demandas_total']}")
            print(f"Demandas pendentes: {resumo['demandas_pendentes']}")
            print(f"Demandas atendidas: {resumo['demandas_atendidas']}")

        elif opcao == "0":
            print("Encerrando o sistema SAMA.")
            break

        else:
            print("Opção inválida.")


if __name__ == "__main__":
    main()
